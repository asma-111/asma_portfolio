// 1. Message d'accueil selon l'heure
const heure = new Date().getHours();
let message = "Bonsoir";
if (heure < 12) {
  message = "Bonjour";
} else if (heure < 18) {
  message = "Bon après-midi";
}
document.getElementById("accueil").textContent = message + " et bienvenue sur mon portfolio !";

// 2. Mode sombre
const boutonTheme = document.getElementById("theme-btn");
if (localStorage.getItem("theme") === "sombre") {
  document.body.classList.add("sombre");
}
boutonTheme.addEventListener("click", () => {
  document.body.classList.toggle("sombre");
  const actif = document.body.classList.contains("sombre");
  localStorage.setItem("theme", actif ? "sombre" : "clair");
});

// 3. Bouton retour en haut
const boutonHaut = document.getElementById("haut-btn");
window.addEventListener("scroll", () => {
  boutonHaut.style.display = window.scrollY > 200 ? "block" : "none";
});
boutonHaut.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});