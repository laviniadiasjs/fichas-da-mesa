// Configuração do site de fichas.

window.FICHAS_CONFIG = {
  // Projeto "fichas-da-mesa" no Firebase.
  // Esta chave não é secreta: quem protege os dados são as regras do Firestore.
  firebase: {
    apiKey: "AIzaSyAIx0RwOFf4qVYKFDWlzwp_mLPSAvly3Mw",
    authDomain: "fichas-da-mesa.firebaseapp.com",
    projectId: "fichas-da-mesa",
    storageBucket: "fichas-da-mesa.firebasestorage.app",
    messagingSenderId: "193422924795",
    appId: "1:193422924795:web:cd255fad4d3a4db885895e"
  },

  // E-mail(s) do Google de quem pode criar e editar fichas.
  // Tem que ser igual ao que está nas regras do Firestore.
  mestres: ["laviniaddeoliveira@gmail.com", "alexandredias929@hotmail.com"]
};
