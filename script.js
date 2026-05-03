const form = document.getElementById("loginForm");
const error = document.getElementById("error");

// Faux compte (démo uniquement)
const fakeUser = {
    username: "Lyv1400_2500",
    password: "PommeDeTerreAuFour_/47"
};

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === fakeUser.username && password === fakeUser.password) {
        // Stockage en local (simulation connexion)
        localStorage.setItem("user", username);

        alert("Connexion réussie !");
        window.location.href = "https://lwjbport.wordpress.com/"; // optionnel
    } else {
        error.textContent = "Identifiants incorrects";
    }
});
