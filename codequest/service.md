# Architecture et fonctionnement des services CodeQuest

Ce document explique le rôle de chaque service backend, son mode de démarrage, ses ports, ses bases de données et ses communications avec les autres services.

## 1. Architecture générale

CodeQuest utilise une architecture composée de plusieurs microservices Java. Chaque service est une application indépendante, construite dans sa propre image Docker et exécutée dans son propre conteneur.

```text
Frontend : localhost:5173
        |
        | HTTP / JSON
        v
+-------------------+       +-------------------+
| user-service      |       | course-service    |
| HTTP : 8081       |------>| HTTP : 8082       |
+---------+---------+       +---------+---------+
          |                           |
          v                           v
     user_db                     course_db

+-------------------+       +-------------------+
| assessment-service|       | progress-service  |
| HTTP : 8083       |<------| HTTP : 8084       |
+---------+---------+       +----+---------+----+
          |                      |         |
          v                      |         +---- SOAP ----> certificate-service : 8085
   assessment_db                 |         |
                                 |         +---- SOAP ----> academic-service : 8086
                                 v
                            progress_db
```

Les services utilisent deux styles de communication :

- **REST/HTTP avec JSON** pour les opérations utilisateur, cours, évaluations et progression ;
- **SOAP/XML** pour la génération des certificats et la publication académique des notes.

Il n’y a pas de Tomcat obligatoire. Les services REST démarrent le serveur HTTP Java intégré `com.sun.net.httpserver.HttpServer`. Le service de certificats utilise `jakarta.xml.ws.Endpoint` pour exposer son endpoint SOAP.

---

## 2. Démarrage dans Docker

Le fichier [`docker-compose.yml`](docker-compose.yml) définit MySQL et les services backend.

Pour les services Java, le build utilise les Dockerfiles présents dans [`backend/docker/services`](backend/docker/services).

Chaque Dockerfile utilise une construction multi-stage :

```text
Étape build : image Maven + JDK 17
        |
        | mvn clean package -DskipTests
        v
JAR du service
        |
        v
Étape run : image JRE 17 légère
        |
        | ENTRYPOINT java -jar app.jar
        v
Conteneur du service
```

Exemple pour `user-service` :

```dockerfile
ENTRYPOINT ["java", "-jar", "app.jar"]
```

Cela signifie que Docker lance automatiquement l’application Java lorsque le conteneur démarre. Le code `Main.java` démarre ensuite le serveur HTTP ou SOAP correspondant.

### Ports exposés

| Service | Port | Protocole | Rôle |
|---|---:|---|---|
| `user-service` | `8081` | HTTP/JSON | Utilisateurs et authentification |
| `course-service` | `8082` | HTTP/JSON | Cours, leçons, exercices et groupes |
| `assessment-service` | `8083` | HTTP/JSON | Quiz, tentatives et correction |
| `progress-service` | `8084` | HTTP/JSON | Inscriptions, progression et publications |
| `certificate-service` | `8085` | SOAP/XML | Génération et vérification des certificats |
| `academic-service` | `8086` | SOAP/XML | Publication académique des notes |
| `mysql` | `3306` interne | MySQL | Bases de données des services |

Depuis la machine hôte, les services REST sont accessibles avec `localhost`. Depuis un conteneur Docker, un service doit utiliser le nom Docker de l’autre service, par exemple `http://user-service:8081` ou `http://mysql:3306`.

### Dépendances Docker

`docker-compose.yml` attend que MySQL soit disponible avant de démarrer les services qui utilisent une base de données :

```yaml
depends_on:
  mysql: { condition: service_healthy }
```

Le healthcheck vérifie que MySQL répond correctement avant le lancement des services.

---

## 3. `user-service`

### Rôle

`user-service` gère les comptes utilisateurs :

- inscription ;
- connexion ;
- recherche d’un utilisateur par son identifiant ;
- stockage du rôle `STUDENT` ou `PROFESSOR`.

### Démarrage

Fichier principal :

```text
user-service/src/main/java/tn/codequest/user/Main.java
```

Le service crée un `HttpServer` sur le port `8081` et redirige les requêtes `/api/users` vers `RestRouter`.

### Routes principales

```http
POST /api/users
POST /api/users/login
GET  /api/users/{id}
```

L’inscription vérifie les champs obligatoires, refuse les mots de passe de moins de six caractères et empêche les emails en double.

Le mot de passe n’est jamais stocké en clair. La classe `User` utilise BCrypt :

```java
BCrypt.hashpw(plainPassword, BCrypt.gensalt(12))
```

Lors de la connexion, le mot de passe fourni est comparé au hash enregistré.

### Base de données

```text
Base : user_db
Table principale : users
```

La connexion est configurée par :

```text
DB_URL
DB_USER
DB_PASSWORD
```

### Communication avec les autres services

`course-service` et `progress-service` peuvent appeler :

```http
GET http://user-service:8081/api/users/{id}
```

---

## 4. `course-service`

### Rôle

`course-service` gère le contenu pédagogique :

- cours ;
- leçons ;
- exercices ;
- groupes d’étudiants ;
- membres des groupes.

### Démarrage

Fichier principal :

```text
course-service/src/main/java/tn/codequest/course/Main.java
```

Le service écoute sur le port `8082` et connecte le même `RestRouter` à plusieurs contextes :

```text
/api/courses
/api/lessons
/api/exercises
/api/groups
```

### Fonctionnement interne

Le routeur reçoit la requête et délègue aux services métier :

```text
RestRouter
   |
   +-- CourseService
   +-- LessonService
   +-- GroupService
```

Les classes du dossier `model` représentent les données persistées, notamment `Course`, `Lesson`, `Exercise`, `ClassGroup` et `GroupMember`.

### Communication avec `user-service`

Le client `UserClient` vérifie ou récupère les informations d’un utilisateur avec :

```http
GET http://user-service:8081/api/users/{id}
```

L’URL est configurable avec `USER_SERVICE_URL`. Dans Docker Compose, elle doit pointer vers :

```text
http://user-service:8081
```

### Base de données

```text
Base : course_db
```

---

## 5. `assessment-service`

### Rôle

`assessment-service` gère les évaluations :

- quiz ;
- questions ;
- réponses ;
- tentatives des étudiants ;
- calcul des scores ;
- validation des exercices ;
- résultats par cours.

### Démarrage

Fichier principal :

```text
assessment-service/src/main/java/tn/codequest/assessment/Main.java
```

Le service écoute sur le port `8083` et expose le contexte général :

```text
/api
```

Le routeur utilise notamment :

```text
QuizService
SubmissionService
ResultService
```

### Communication avec `course-service`

Le client `CourseClient` récupère les informations nécessaires à la validation des exercices :

```http
GET http://course-service:8082/api/exercises/{id}
GET http://course-service:8082/api/courses/{id}/lessons
GET http://course-service:8082/api/lessons/{id}/exercise
```

L’URL est configurable avec `COURSE_SERVICE_URL`.

### Correction du code

Le projet contient également `CodeChecker`. Il peut inspecter le code compilé d’un exercice avec un `URLClassLoader` afin de vérifier les règles associées à l’exercice.

### Base de données

```text
Base : assessment_db
```

---

## 6. `progress-service`

### Rôle

`progress-service` orchestre la progression globale de l’étudiant :

- inscription d’un étudiant à un cours ;
- récupération des informations utilisateur, cours et groupe ;
- création et suivi des demandes de certificats ;
- publication des notes d’un groupe ;
- communication avec les services d’évaluation, de certificats et d’administration académique.

### Démarrage

Fichier principal :

```text
progress-service/src/main/java/tn/codequest/progress/Main.java
```

Le service écoute sur le port `8084` et utilise le routeur `/api`.

### Routes principales

```http
POST /api/enrollments
POST /api/publications
```

Les routes supplémentaires liées aux inscriptions et aux certificats sont traitées dans `RestRouter` et `EnrollmentService`.

### Fonctionnement d’une inscription

Une inscription peut nécessiter les informations suivantes :

1. vérifier que l’utilisateur existe avec `user-service` ;
2. vérifier que le cours ou le groupe existe avec `course-service` ;
3. enregistrer l’inscription dans `progress_db` ;
4. retourner le résultat au frontend.

### Clients REST internes

`progress-service` appelle :

```text
user-service       GET /api/users/{id}
course-service     GET /api/courses/{id}
course-service     GET /api/groups/{id}
assessment-service GET /api/attempts/{id}
assessment-service GET /api/users/{userId}/courses/{courseId}/results
```

Les URLs sont configurées avec :

```text
USER_SERVICE_URL
COURSE_SERVICE_URL
ASSESSMENT_SERVICE_URL
```

### Communication SOAP

Pour générer un certificat, `CertificateSoapClient` envoie une requête SOAP à :

```text
http://certificate-service:8085/ws/certificates
```

Pour publier les notes, `AcademicSoapClient` envoie une requête SOAP à :

```text
http://academic-service:8086/ws/academic
```

Les URLs sont configurées avec :

```text
CERTIFICATE_SOAP_URL
ACADEMIC_SOAP_URL
```

### Base de données

```text
Base : progress_db
```

---

## 7. `certificate-service`

### Rôle

`certificate-service` gère les certificats obtenus par les étudiants :

- génération d’un certificat ;
- consultation d’un certificat ;
- vérification de validité d’un certificat.

### Protocole

Ce service utilise SOAP/JAX-WS au lieu de REST.

Fichier principal :

```text
certificate-service/src/main/java/tn/codequest/certificate/Main.java
```

Le démarrage est réalisé avec :

```java
Endpoint.publish(
    "http://0.0.0.0:8085/ws/certificates",
    new CertificateWebService()
);
```

Le contrat SOAP est défini dans `CertificateWebService`.

### Opérations SOAP

```text
genererCertificat
consulterCertificat
verifierCertificat
```

Le WSDL est disponible à :

```text
http://localhost:8085/ws/certificates?wsdl
```

Depuis Docker, le client doit utiliser :

```text
http://certificate-service:8085/ws/certificates
```

### Gestion des erreurs

Le service définit des faults SOAP dédiées, notamment :

- `DemandeInvalideFault` ;
- `CertificatIntrouvableFault` ;
- `ScoreInsuffisantFault`.

### Base de données

```text
Base : certificate_db
```

---

## 8. `academic-service`

### Rôle prévu

`academic-service` est prévu pour recevoir et traiter la publication académique des notes envoyées par `progress-service`.

Le client correspondant dans `progress-service` est :

```text
AcademicSoapClient
```

Il construit une enveloppe SOAP contenant :

- l’identifiant du lot ;
- l’identifiant du groupe ;
- l’identifiant du cours ;
- les étudiants ;
- leurs notes sur 20.

L’endpoint attendu est :

```text
http://academic-service:8086/ws/academic
```

### État actuel du dépôt

Le Dockerfile existe dans :

```text
backend/docker/services/academic-service.Dockerfile
```

Il attend cependant un projet Maven à la racine :

```text
academic-service/pom.xml
academic-service/src
```

Dans l’arborescence actuelle, le dossier `academic-service` n’est pas présent au même niveau que `user-service`, `course-service`, `assessment-service`, `progress-service` et `certificate-service`.

Par conséquent, la construction complète avec le profil `services` ne pourra pas construire `academic-service` tant que son projet Maven n’aura pas été ajouté.

Le Dockerfile prévoit un endpoint SOAP sur le port `8086` et utilise :

```dockerfile
ENTRYPOINT ["java", "--add-opens", "java.base/java.lang=ALL-UNNAMED", "-jar", "app.jar"]
```

### Base prévue

```text
Base : academic_db
```

---

## 9. Bases de données

Chaque service possède sa propre base logique afin de limiter le couplage entre services :

| Service | Base |
|---|---|
| `user-service` | `user_db` |
| `course-service` | `course_db` |
| `assessment-service` | `assessment_db` |
| `progress-service` | `progress_db` |
| `certificate-service` | `certificate_db` |
| `academic-service` | `academic_db` |

MySQL est lancé dans un conteneur séparé. Les services Java se connectent à MySQL avec le nom réseau `mysql`, et non avec `localhost`.

Les identifiants sont fournis par les variables d’environnement :

```text
MYSQL_ROOT_PASSWORD
MYSQL_USER
MYSQL_PASSWORD
MYSQL_PORT
```

---

## 10. Exemple de scénario complet

Voici un exemple de parcours lorsque l’étudiant termine un cours :

```text
1. Le frontend demande les cours à course-service.
2. L’étudiant s’inscrit via progress-service.
3. progress-service vérifie l’utilisateur auprès de user-service.
4. progress-service vérifie le cours auprès de course-service.
5. L’étudiant répond aux évaluations via assessment-service.
6. assessment-service récupère les exercices auprès de course-service.
7. assessment-service calcule le score.
8. progress-service récupère les résultats auprès de assessment-service.
9. progress-service demande un certificat à certificate-service en SOAP.
10. Le certificat est enregistré et son identifiant est retourné au frontend.
11. Les notes peuvent être publiées vers academic-service en SOAP.
```

---

## 11. Variables d’environnement principales

| Variable | Service | Valeur Docker attendue |
|---|---|---|
| `DB_URL` | Services avec base | `jdbc:mysql://mysql:3306/<database>` |
| `DB_USER` | Services avec base | `${MYSQL_USER}` |
| `DB_PASSWORD` | Services avec base | `${MYSQL_PASSWORD}` |
| `USER_SERVICE_URL` | course/progress | `http://user-service:8081` |
| `COURSE_SERVICE_URL` | assessment/progress | `http://course-service:8082` |
| `ASSESSMENT_SERVICE_URL` | progress | `http://assessment-service:8083` |
| `CERTIFICATE_SOAP_URL` | progress | `http://certificate-service:8085/ws/certificates` |
| `ACADEMIC_SOAP_URL` | progress | `http://academic-service:8086/ws/academic` |

Les classes clientes utilisent une valeur `localhost` comme fallback lorsqu’elles sont lancées en dehors de Docker. Dans Docker Compose, les variables d’environnement remplacent ces valeurs par les noms des services Docker.

---

## 12. Résumé des responsabilités

| Service | Responsabilité principale | Communication |
|---|---|---|
| `user-service` | Comptes, connexion, rôles | REST/JSON |
| `course-service` | Cours et contenu pédagogique | REST/JSON |
| `assessment-service` | Quiz, exercices et scores | REST/JSON |
| `progress-service` | Inscriptions et orchestration | REST/JSON + SOAP |
| `certificate-service` | Certificats | SOAP/XML |
| `academic-service` | Publication des notes | SOAP/XML |

Chaque service est autonome, démarre dans son propre conteneur et possède sa propre logique métier. `progress-service` joue le rôle d’orchestrateur : il coordonne plusieurs services pour gérer les inscriptions, les résultats, les certificats et la publication des notes.
