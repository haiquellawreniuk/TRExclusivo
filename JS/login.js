// Configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCvH_BLnhxc9sjG57j0lDc5JQFDwBEWwwU",
  authDomain: "trexclusivo-5fdb3.firebaseapp.com",
  projectId: "trexclusivo-5fdb3",
  storageBucket: "trexclusivo-5fdb3.firebasestorage.app",
  messagingSenderId: "875491191784",
  appId: "1:875491191784:web:e9d6791fe1f4b4a0a0125d",
  measurementId: "G-Y75C7XKSDV"
};

// Inicializar Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

// Capturar el formulario
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  auth.signInWithEmailAndPassword(email, password)
    .then((userCredential) => {
      // Login exitoso
      window.location.href = "panel.html";
    })
    .catch((error) => {
      document.getElementById("error-message").style.display = "block";
      document.getElementById("error-message").innerText = "⚠️ " + error.message;
    });
});
