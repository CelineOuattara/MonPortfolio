document.forms["contactform"].addEventListener("submit", function(e) {
  e.preventDefault(); 

  let prenom = document.getElementById("prenom").value.trim();
  let nom = document.getElementById("nom").value.trim();
  let projet = document.getElementById("projet").value.trim();
  let message= document.getElementById("message").value.trim();
  let resultat = document.getElementById("resultat");

  if (prenom === "" || nom === "" ||  projet === "" || message === "") {
    alert("Veuillez remplir tous les champs!");
  } else {
    document.getElementById("resultat").textContent= " Message envoyé avec succès ✅";
    this.reset();
  }
});


function survoler(el) {
    el.style.backgroundColor = "#e0f7fa";     
    el.style.transform = "scale(1.02)";
    el.style.transition = "0.3s ease";
    el.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.2)";
}

function quitter(el) {
    el.style.backgroundColor = "";
    el.style.transform = "scale(1)";
    el.style.boxShadow = "none";
}

// Ajout des animations de survol aux sections et boutons
document.addEventListener('DOMContentLoaded', (event) => {
    const interactiveElements = document.querySelectorAll('#acceuil, #apropos, #projets, #competence, #contact, .submit_btn');
    interactiveElements.forEach(element => {
        element.setAttribute('onmouseover', 'survoler(this)');
        element.setAttribute('onmouseout', 'quitter(this)');
    });
});

/*
Le code pour le mode sombre ci-dessous est défectueux car il cible un ID "submit_btn" qui n'existe pas 
et qui est en réalité une classe utilisée par plusieurs boutons. 
Pour le faire fonctionner, il faudrait un bouton dédié dans le HTML.

const btn = document.getElementById("submit_btn");
btn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  btn.textContent = document.body.classList.contains("dark-mode") 
    ? " Mode clair" 
    : " Mode sombre";
});
*/