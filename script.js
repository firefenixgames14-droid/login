const form = document.getElementById("loginForm");
const error = document.getElementById("error");

// Faux compte (démo uniquement)
const fakeUser = {
    username: "admin",
    password: "1234"
};

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === fakeUser.username && password === fakeUser.password) {
        // Stockage en local (simulation connexion)
        localStorage.setItem("user", username);

        alert("Connexion réussie !");
        window.location.href = "dashboard.html"; // optionnel
    } else {
        error.textContent = "Identifiants incorrects";
    }
});