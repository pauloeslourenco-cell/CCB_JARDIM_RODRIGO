// Configuração do Firebase (Configurações do projeto → Seus apps → Web).
// Estes dados não são secretos: a segurança fica nas regras (firestore.rules).
window.FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

// E-mails com acesso de administrador (liberam cadastros).
window.ADMIN_EMAILS = ["paulo.es.lourenco@gmail.com"];

// Opcional: envio automático do e-mail de liberação pelo EmailJS (emailjs.com).
// Sem isso, ao liberar alguém, o app abre seu e-mail com a mensagem pronta.
window.EMAILJS_CONFIG = { serviceId: "", templateId: "", publicKey: "" };
