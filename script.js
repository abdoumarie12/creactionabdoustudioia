const page = location.pathname.split("/").pop() || "Accueil.html";

document.querySelectorAll("header nav a").forEach(lien => {
    if (lien.getAttribute("href") === page){
        lien.classList.add("active");
    }
});

const bouton = document.querySelector(".menu-btn");
const menu = document.querySelector("header nav");

bouton.addEventListener("click", () => {
    menu.classList.toggle("open");
});