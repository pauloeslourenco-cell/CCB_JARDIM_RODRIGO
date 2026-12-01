// Configuração do Firebase (Configurações do projeto → Seus apps → Web).
// Estes dados não são secretos: a segurança fica nas regras (firestore.rules).
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyD1XEVAmir9AYuWLpAkifuYc3PvrMmSJ7Q",
  authDomain: "ccb-jardim-rodrigo.firebaseapp.com",
  projectId: "ccb-jardim-rodrigo",
  storageBucket: "ccb-jardim-rodrigo.firebasestorage.app",
  messagingSenderId: "851777401720",
  appId: "1:851777401720:web:800c173a16a8e4c65a8e8d"
};

// E-mails com acesso de administrador (liberam cadastros).
window.ADMIN_EMAILS = ["paulo.es.lourenco@gmail.com"];

// Opcional: envio automático do e-mail de liberação pelo EmailJS (emailjs.com).
// Sem isso, ao liberar alguém, o app abre seu e-mail com a mensagem pronta.
window.EMAILJS_CONFIG = { serviceId: "", templateId: "", publicKey: "" };
