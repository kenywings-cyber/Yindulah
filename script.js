
import { app } from './firebase-config.js'; // Firebase config importée mais non encore utilisée ici

document.getElementById("registerForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const inputs = this.querySelectorAll("input");
  const [name, email, pass1, pass2] = inputs;

  if (pass1.value !== pass2.value) {
    alert("❌ Les mots de passe ne correspondent pas !");
    return;
  }

  if (pass1.value.length < 8) {
    alert("❌ Le mot de passe doit contenir au moins 8 caractères.");
    return;
  }

  // ✅ TODO: ici tu peux utiliser Firebase Auth pour enregistrer l'utilisateur
  // Exemple plus tard : createUserWithEmailAndPassword(auth, email.value, pass1.value)

  alert("✅ Compte créé avec succès !");
  this.reset();
});
