// on crée les ampoules de la guirlande
const guirlande = document.querySelector(".guirlande");

for (let i = 0; i < 10; i++) {
    const ampoule = document.createElement("div");
    ampoule.className = "ampoule";
    guirlande.appendChild(ampoule);
}

// fonction qui crée un confetti
function creerConfetti() {
    const couleurs = ["#d4af37", "#f3e2b3", "white"];
    const confetti = document.createElement("div");

    confetti.className = "confetti";
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.backgroundColor = couleurs[Math.floor(Math.random() * couleurs.length)];
    document.body.appendChild(confetti);

    // on supprime le confetti après sa chute
    setTimeout(function () {
        confetti.remove();
    }, 5000);
}

// quelques confettis tout le temps
setInterval(creerConfetti, 500);

// beaucoup de confettis quand on clique sur le bouton
const bouton = document.getElementById("bouton");

bouton.addEventListener("click", function () {
    for (let i = 0; i < 60; i++) {
        setTimeout(creerConfetti, i * 30);
    }
});
