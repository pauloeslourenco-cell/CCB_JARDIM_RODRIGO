# Gestão da Irmandade — CCB Jardim Rodrigo

Plataforma para cadastro de famílias, visitas (com fichas em PDF e QR code), quadro estilo Trello,
calendário de visitas e liberação de acessos com login Google.

- Site: Firebase Hosting (`public/`)
- Banco: Cloud Firestore (regras em `firestore.rules`)
- Login: Firebase Authentication (Google)
- CEP: ViaCEP

## Publicação
Todo `push` na branch `main` publica o site e as regras pelo GitHub Actions
(`.github/workflows/deploy.yml`). O segredo `FIREBASE_SERVICE_ACCOUNT` precisa conter
a chave JSON da conta de serviço do projeto Firebase.

## Configuração
`public/config.js` — dados do app Web do Firebase, e-mails de administrador e (opcional) EmailJS.
Ao trocar o e-mail de administrador, altere também `firestore.rules`.
