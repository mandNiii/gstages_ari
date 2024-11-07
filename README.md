# Gstages 2024

Gstages 2024 est une application de gestion de stages pour les étudiants, les superviseurs, et les entreprises. Elle permet de gérer les informations sur les stages et les entreprises, ainsi que d’afficher des données pertinentes aux utilisateurs en fonction de leur rôle. Ce projet utilise une architecture basée sur des composants en React pour le frontend et une API en Java Spring Boot pour le backend.

## Fonctionnalités

L'application offre les fonctionnalités suivantes :

- **Gestion des étudiants** : Les superviseurs peuvent créer, modifier et supprimer des informations sur les étudiants.
- **Gestion des stages** : Les entreprises et les superviseurs peuvent créer, modifier et supprimer des stages. Les étudiants peuvent voir les stages disponibles mais n’ont pas d’accès aux actions de création ou de modification.
- **Gestion des entreprises** : Les entreprises et les superviseurs peuvent gérer les informations sur les entreprises.
- **Authentification basée sur les rôles** : Les utilisateurs accèdent aux fonctionnalités en fonction de leur rôle (Étudiant, Superviseur, Entreprise).

## Rôles et permissions

Les accès aux fonctionnalités sont conditionnés par un contrôle d'accès basé sur les rôles. 

Voici la matrice des permissions :

| Fonctionnalité | Étudiant | Entreprise | Superviseur |
|----------------|----------|------------|-------------|
| Liste des stages | Oui | Oui | Oui |
| Détails du stage | Oui | Oui | Oui |
| Création/Modification/Suppression des stages | Non | Oui | Oui |
| Liste des étudiants | Non | Non | Oui |
| Détails de l'étudiant | Non | Non | Oui |
| Création/Modification/Suppression des étudiants | Non | Non | Oui |
| Liste des entreprises | Oui | Oui | Oui |
| Détails de l'entreprise | Oui | Oui | Oui |
| Création/Modification/Suppression des entreprises | Non | Oui | Oui |

## Installation

### Prérequis

- **Node.js**
- **Java**
- **Maven**

### Étapes

1. Clonez le dépôt :
    ```bash
    git clone https://gitlab-etu.fil.univ-lille.fr/nizar.mandour.etu/gstages_ari_miage_2024
    ```
2. Accédez au dossier du projet :
    ```bash
    cd gstages_2024
    ```
3. Installez les dépendances du backend et démarrez l'API Spring Boot :
    ```bash
    cd backend
    mvn install
    mvn spring-boot:run
    ```
4. Accédez au dossier `frontend` et installez les dépendances pour le frontend :
    ```bash
    cd ../frontend
    npm install
    npm start
    ```

L'application est maintenant disponible à l'adresse [http://localhost:3000](http://localhost:3000) et le backend à l'adresse [http://localhost:8080](http://localhost:8080).

## Utilisation

### Connexion et Accès aux Fonctionnalités

1. Créez un compte avec l'un des rôles suivants :
    - **Étudiant** (ROLE_STUDENT)
    - **Superviseur** (ROLE_SUPERVISOR)
    - **Entreprise** (ROLE_ENTERPRISE)
2. En fonction du rôle de l'utilisateur connecté, les fonctionnalités et actions autorisées s’afficheront dans l’interface.

## Auteurs

- **Nizar Mandour**


