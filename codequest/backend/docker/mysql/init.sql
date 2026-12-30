CREATE DATABASE IF NOT EXISTS user_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS course_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS assessment_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS progress_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS certificate_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS academic_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE USER IF NOT EXISTS 'codequest'@'%' IDENTIFIED BY 'codequest_pwd';
GRANT ALL PRIVILEGES ON user_db.* TO 'codequest'@'%';
GRANT ALL PRIVILEGES ON course_db.* TO 'codequest'@'%';
GRANT ALL PRIVILEGES ON assessment_db.* TO 'codequest'@'%';
GRANT ALL PRIVILEGES ON progress_db.* TO 'codequest'@'%';
GRANT ALL PRIVILEGES ON certificate_db.* TO 'codequest'@'%';
GRANT ALL PRIVILEGES ON academic_db.* TO 'codequest'@'%';
FLUSH PRIVILEGES;
