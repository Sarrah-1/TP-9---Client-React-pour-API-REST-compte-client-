# TP 9 - Client React pour API REST (compte-client)

Pre-requis : Node.js LTS (npm inclus) + le backend ms-banque lance sur le port 8082.

## Lancer
    cd compte-client
    npm install
    npm start
=> http://localhost:3000

## Backend (important)
Le backend ms-banque (zip fourni) contient maintenant CorsConfig.java qui autorise
http://localhost:3000. Sans lui le navigateur bloque les appels (erreur CORS).
Lance-le avec : mvn spring-boot:run

## Fichiers
- src/config.js            URL de base de l'API (http://localhost:8082/banque)
- src/App.js               assemble le formulaire + la liste
- src/components/CompteForm.js, CompteList.js

## ScreenShots
<img width="642" height="173" alt="Capture d&#39;écran 2026-12-19 160145" src="https://github.com/user-attachments/assets/fbe1f3cb-78c8-43b9-bdef-570a9b1707b0" />
<img width="656" height="389" alt="Capture d&#39;écran 2026-12-19 160201" src="https://github.com/user-attachments/assets/df7772ed-5cb7-40cc-9cd5-4306cf488584" />
