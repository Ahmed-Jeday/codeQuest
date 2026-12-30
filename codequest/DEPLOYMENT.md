# Déploiement Docker — CodeQuest / CodeCampus

## État actuel du dépôt

Le dépôt contient le frontend React/Vite (`frontend/`) et l'infrastructure Docker.
Les six projets Maven (`user-service/`, `course-service/`, `assessment-service/`,
`progress-service/`, `certificate-service/`, `academic-service/`) et leurs fichiers
`persistence.xml` **ne sont pas encore présents**. En conséquence :

- `docker compose up -d` démarre **MySQL uniquement** (étape 1) et fonctionne tel quel ;
- les 6 services et leurs Dockerfiles sont prêts (étape 2) mais placés derrière le
  profil Compose `services`, en attente des projets Maven.

## Arborescence

```
codequest/
├── docker-compose.yml              # MySQL + 6 services (profil « services »)
├── .env                            # secrets locaux (non versionné)
├── .env.example                    # modèle à copier vers .env
├── .dockerignore
├── backend/
│   └── docker/
│       ├── mysql/init.sql          # crée les 6 bases + l'utilisateur applicatif
│       └── services/
│           ├── user-service.Dockerfile
│           ├── course-service.Dockerfile
│           ├── assessment-service.Dockerfile
│           ├── progress-service.Dockerfile
│           ├── certificate-service.Dockerfile
│           └── academic-service.Dockerfile
└── frontend/                       # React + Vite (hors Docker, inchangé)
```

## Étape 1 — MySQL en Docker (disponible maintenant)

Depuis la racine `codequest/` :

```bash
cp .env.example .env    # puis renseigner MYSQL_ROOT_PASSWORD
docker compose up -d
docker compose logs -f mysql   # attendre « ready for connections »
```

Variables de `.env` :

| Variable | Rôle | Défaut `.env.example` |
| --- | --- | --- |
| `MYSQL_ROOT_PASSWORD` | mot de passe root MySQL (obligatoire) | à personnaliser |
| `MYSQL_USER` | compte applicatif | `codequest` |
| `MYSQL_PASSWORD` | mot de passe du compte applicatif | `codequest_pwd` |
| `MYSQL_PORT` | port publié sur l'hôte (127.0.0.1) | `3307` |

Le port est publié sur `127.0.0.1:3307` par défaut pour éviter tout conflit avec un
MySQL local ; le conteneur écoute sur `3306`. `backend/docker/mysql/init.sql` crée les
6 bases et le compte `codequest` **au premier démarrage uniquement** (volume vide).

Depuis IntelliJ (service hors Docker), la connexion JDBC est donc :

```
jdbc:mysql://localhost:3307/user_db?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
```

(et `localhost:3307` pour `course_db`, `assessment_db`, `progress_db`,
`certificate_db`, `academic_db`). Le frontend reste sur l'hôte (`npm run dev`) et
n'utilise pas MySQL pour l'instant.

## Étape 2 — Les 6 services dans Docker (dès que les projets Maven sont ajoutés)

1. Placer les 6 projets Maven à la racine `codequest/` (à côté de `frontend/`).
2. Vérifier que chaque `pom.xml` produit bien `target/<service>.jar` (sinon adapter
   le `COPY --from=build` du Dockerfile correspondant) et que le port exposé
   correspond (8081 → 8086).
3. Dans chaque `persistence.xml`, remplacer la connexion locale par celle du conteneur
   (`mysql` = nom du service Docker, jamais `localhost` à l'intérieur d'un conteneur) :

   ```xml
   <property name="javax.persistence.jdbc.url"
             value="jdbc:mysql://mysql:3306/user_db?useSSL=false&amp;allowPublicKeyRetrieval=true&amp;serverTimezone=UTC"/>
   <property name="javax.persistence.jdbc.user"     value="codequest"/>
   <property name="javax.persistence.jdbc.password" value="codequest_pwd"/>
   <property name="javax.persistence.jdbc.driver"   value="com.mysql.cj.jdbc.Driver"/>
   <property name="hibernate.dialect"               value="org.hibernate.dialect.MySQL8Dialect"/>
   <property name="hibernate.hbm2ddl.auto"          value="update"/>
   ```

   Adapter uniquement le nom de la base (`course_db`, `assessment_db`, …). Pour que
   le même jar fonctionne en local et en conteneur, remplacer ces valeurs par des
   variables d'environnement lues au démarrage (les noms de variables sont à choisir
   dans le code Java, ex. `DB_HOST`, `DB_USER`, `DB_PASSWORD`).
4. Rendre les URLs inter-services configurables (variable d'environnement ou fichier
   de configuration) :
   - `progress-service` → `http://user-service:8081`, `http://course-service:8082`,
     `http://assessment-service:8083`, etc. (au lieu de `http://localhost:808x`) ;
   - SOAP : `http://certificate-service:8085/ws/certificates?wsdl` et
     `http://academic-service:8086/ws/academic?wsdl`.
5. Lancer la stack complète :

   ```bash
   docker compose --profile services up -d --build
   ```

`depends_on` + healthcheck MySQL garantissent l'ordre de démarrage (MySQL prêt, puis
les services SOAP et REST). Le frontend reste hors Docker : depuis le navigateur,
`http://localhost:8081` … `8086` fonctionnent car les ports sont publiés, et l'origine
CORS `http://localhost:5173` ne change pas.

## Commandes usuelles

```bash
docker compose up -d                          # MySQL seul
docker compose --profile services up -d --build   # tout (une fois les services présents)
docker compose ps                             # état des services
docker compose logs -f mysql                  # logs MySQL
docker compose logs -f user-service           # logs d'un service
docker compose stop certificate-service       # test « service arrêté » -> certificat PENDING
docker compose start certificate-service
docker compose stop academic-service          # test « service arrêté » -> PUBLICATION_PENDING
docker compose start academic-service
docker compose down                           # arrêter (données conservées)
docker compose down -v                        # arrêter ET effacer les volumes (reset des bases)
docker exec -it codequest-mysql mysql -ucodequest -pcodequest_pwd -e "SHOW DATABASES;"
```

## Paragraphe pour le rapport (section « Déploiement »)

> *Les six bases MySQL sont instanciées dans un conteneur unique via `docker-compose`
> (script `backend/docker/mysql/init.sql` créant les six schémas et le compte
> applicatif). Les six services sont construits par un Dockerfile multi-stage
> (Maven → JRE 17) et orchestrés par le même `docker-compose.yml`, avec healthcheck
> sur MySQL et `depends_on` respectant l'ordre SOAP puis REST ; ils sont activés par
> le profil `services`. Les URLs inter-services et les paramètres de connexion sont
> fournis par variables d'environnement, ce qui permet le même artefact en local
> (`localhost`) et en conteneur (nom de service Docker). Le frontend React/Vite reste
> exécuté sur l'hôte et consomme les API exposées sur les ports 8081 à 8086.*
