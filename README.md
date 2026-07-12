SUAI Platform
📌 Description

SUAI Platform est une application web développée avec une architecture monorepo basée sur Turborepo.

Le projet comprend :

Frontend : Next.js + React + TypeScript + Tailwind CSS
Backend : NestJS + Prisma + PostgreSQL
Architecture : Monorepo avec Turborepo

L'objectif est de fournir une plateforme moderne présentant les services de SUAI, notamment les départements Call Center et IT, avec une architecture évolutive et maintenable.

🚀 Technologies utilisées
Frontend
Next.js
React
TypeScript
Tailwind CSS
Framer Motion
Backend
NestJS
Prisma ORM
PostgreSQL
Outils
Turborepo
npm Workspaces
Git
GitHub
📁 Structure du projet
suai/
│
├── apps/
│   ├── frontend/      # Application Next.js
│   └── backend/       # API NestJS
│
├── packages/
│   ├── ui/
│   ├── eslint-config/
│   └── typescript-config/
│
├── package.json
├── turbo.json
└── README.md
⚙️ Installation
Cloner le projet
git clone https://github.com/tayssir20/SUAI-platforme-.git

Entrer dans le dossier :

cd SUAI-platforme-

Installer les dépendances :

npm install
▶️ Lancer le projet

Depuis la racine du projet :

npm run dev

Le frontend sera disponible sur :

http://localhost:3000

L'API NestJS sera disponible sur :

http://localhost:3001

(Le port du backend peut varier selon votre configuration.)

🗄️ Base de données

Le projet utilise PostgreSQL avec Prisma.

Pour générer le client Prisma :

npx prisma generate

Appliquer les migrations :

npx prisma migrate dev
🌿 Git

Créer une nouvelle branche :

git checkout -b feature/nom-de-la-fonctionnalite

Envoyer les modifications :

git add .
git commit -m "Description des modifications"
git push
📅 État du projet

✅ Architecture Turborepo

✅ Frontend Next.js

✅ Backend NestJS

✅ Configuration Prisma

🚧 Développement de la plateforme SUAI en cours.

👨‍💻 Auteur

Mouhamed Tayssir Lamouri

GitHub : https://github.com/tayssir20
