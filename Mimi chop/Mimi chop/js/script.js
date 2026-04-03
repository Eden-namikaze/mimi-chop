// =============================
// CHARGEMENT PANIER
// =============================
let panier = JSON.parse(localStorage.getItem("panier")) || [];


// =============================
// MENU HAMBURGER
// =============================
function toggleMenu() {
  const menu = document.getElementById("sideMenu");
  const overlay = document.getElementById("overlay");

  menu.classList.toggle("active");
  overlay.classList.toggle("active");

  document.body.style.overflow =
    menu.classList.contains("active") ? "hidden" : "auto";
}

document.addEventListener("DOMContentLoaded", function () {
  const liensMenu = document.querySelectorAll(".side-menu a");

  liensMenu.forEach(lien => {
    lien.addEventListener("click", () => {
      document.getElementById("sideMenu").classList.remove("active");
      document.getElementById("overlay").classList.remove("active");
      document.body.style.overflow = "auto";
    });
  });
});


// =============================
// PRODUITS BOUTIQUE
// =============================
const produits = [
  { nom: "Friteuse", prix: 18000, image: "images/friteuse1.jpg", categorie: "electromenager" },
  { nom: "Casserole électrique", prix: 6000, image: "images/casserole2.jpg", categorie: "electromenager" },
  { nom: "Chauffe-eau", prix: 5000, image: "images/Chauffe-eau1.jpg", categorie: "electromenager" },
  { nom: "Ensemble casserole", prix: 33000, image: "images/casserole4.jpg", categorie: "ustensiles" },
  { nom: "Glacière", prix: 21000, image: "images/Glacière.jpg", categorie: "ustensiles" },
  { nom: "Théière", prix: 5000, image: "images/théière.jpg", categorie: "ustensiles" },
  { nom: "Blender silver crest", prix: 12000, image: "images/Blender1.jpg", categorie: "electromenager" },
  { nom: "Extrateur de jus", prix: 14000, image: "images/Extrateur.jpg", categorie: "electromenager" },
  { nom: "Découpeuse ", prix: 4500, image: "images/decoupeuse1.jpg", categorie: "ustensiles" },
  { nom: "Louche", prix: 7000, image: "images/louche1.jpg", categorie: "ustensiles" },
  { nom: "Range vaisselle", prix: 7500, image: "images/vaisselle2.jpg", categorie: "ustensiles" },
  { nom: "Casserole", prix: 12000, image: "images/casserole3.jpg", categorie: "ustensiles" },
  { nom: "Ensemble de cuisine", prix: 7000, image: "images/cuisine.jpg", categorie: "ustensiles" },
  { nom: "Coffret cuillère", prix: 8000, image: "images/Coffret.jpg", categorie: "ustensiles" },
  { nom: "Théière", prix: 5000, image: "images/théière.jpg", categorie: "ustensiles" },
  { nom: "Blender 8en1", prix: 25000, image: "images/Blender3.jpg", categorie: "electromenager" },
  { nom: "Blender 2en1", prix: 17000, image: "images/Blender2.jpg", categorie: "electromenager" },
];

function afficherProduits() {

  const zoneElectro = document.getElementById("electromenager");
  const zoneUstensiles = document.getElementById("ustensiles");

  if (!zoneElectro || !zoneUstensiles) return;

  zoneElectro.innerHTML = "";
  zoneUstensiles.innerHTML = "";

  produits.forEach(produit => {

    const carte = `
      <div class="product-card">
        <img src="${produit.image}" alt="${produit.nom}">
        <h3>${produit.nom}</h3>
        <p class="price">${produit.prix.toLocaleString()} FCFA</p>
        <button onclick="ajouterAuPanier('${produit.nom}', ${produit.prix})">
          Ajouter au panier
        </button>
      </div>
    `;

    if (produit.categorie === "electromenager") {
      zoneElectro.innerHTML += carte;
    } else {
      zoneUstensiles.innerHTML += carte;
    }

  });
}


// =============================
// PANIER PROPRE ET UNIQUE
// =============================

function ajouterAuPanier(nom, prix) {

  const produitExistant = panier.find(p => p.nom === nom);

  if (produitExistant) {
    produitExistant.quantite += 1;
  } else {
    panier.push({
      nom: nom,
      prix: prix,
      quantite: 1
    });
  }

  sauvegarderPanier();
}

function supprimerDuPanier(index) {
  panier.splice(index, 1);
  sauvegarderPanier();
}

function viderPanier() {
  panier = [];
  sauvegarderPanier();
}

function sauvegarderPanier() {
  localStorage.setItem("panier", JSON.stringify(panier));
  mettreAJourPanier();
}

function mettreAJourPanier() {

  const cartCount = document.getElementById("cart-count");
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");

  let total = 0;
  let totalItems = 0;

  // Calcul total + compteur
  panier.forEach((produit) => {
    total += produit.prix * produit.quantite;
    totalItems += produit.quantite;
  });

  // Mettre compteur (même si panier fermé)
  if (cartCount) {
    cartCount.innerText = totalItems;
  }

  // Si panneau panier existe
  if (cartItems && cartTotal) {

    cartItems.innerHTML = "";

    panier.forEach((produit, index) => {
      cartItems.innerHTML += `
        <div class="cart-item">
          <div class="cart-info">
            <p><strong>${produit.nom}</strong></p>

            <div class="quantite-control">
              <button onclick="diminuerQuantite(${index})">−</button>
              <span>${produit.quantite}</span>
              <button onclick="augmenterQuantite(${index})">+</button>
            </div>

            <p>${(produit.prix * produit.quantite).toLocaleString()} FCFA</p>
          </div>

          <button class="delete-btn" onclick="supprimerDuPanier(${index})">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      `;
    });

    cartTotal.innerText = total.toLocaleString();
  }
}

// =============================
// WHATSAPP
// =============================
function commanderWhatsApp() {

  if (panier.length === 0) {
    alert("Votre panier est vide !");
    return;
  }

  let message = "Bonjour Mimi Chop, je veux commander :%0A";
  let total = 0;

  panier.forEach(item => {
    message += `- ${item.nom} (${item.quantite} x ${item.prix} FCFA)%0A`;
    total += item.prix * item.quantite;
  });

  message += `%0ATotal : ${total.toLocaleString()} FCFA`;

  const numero = "22958601366";
  window.open(`https://wa.me/${numero}?text=${message}`, "_blank");
}


// =============================
// OUVRIR / FERMER PANIER
// =============================
function ouvrirPanier() {
  document.getElementById("cartPanel")?.classList.add("active");
  document.getElementById("cartOverlay")?.classList.add("active");
}

function fermerPanier() {
  document.getElementById("cartPanel")?.classList.remove("active");
  document.getElementById("cartOverlay")?.classList.remove("active");
}



//Recherche
function rechercherProduit() {

  const input = document.getElementById("searchInput");
  if (!input) return;

  const valeur = input.value.trim();

  if (valeur === "") return;

  // Redirection vers boutique avec recherche
  window.location.href = `boutique.html?search=${encodeURIComponent(valeur)}`;
}

document.addEventListener("DOMContentLoaded", () => {

  afficherProduits();
  mettreAJourPanier();

  // Lire paramètre URL
  const params = new URLSearchParams(window.location.search);
  const recherche = params.get("search");

  if (recherche) {
    document.getElementById("searchInput").value = recherche;
    filtrerProduits(recherche);
  }
  const input = document.getElementById("searchInput");
  if (input) {
    input.addEventListener("input", afficherSuggestions);
  }

});

function filtrerProduits(valeur) {

  valeur = valeur.toLowerCase();

  const zoneElectro = document.getElementById("electromenager");
  const zoneUstensiles = document.getElementById("ustensiles");

  if (!zoneElectro || !zoneUstensiles) return;

  zoneElectro.innerHTML = "";
  zoneUstensiles.innerHTML = "";

  const produitsFiltres = produits.filter(produit =>
    produit.nom.toLowerCase().includes(valeur)
  );

  produitsFiltres.forEach(produit => {

    const carte = `
      <div class="product-card">
        <img src="${produit.image}" alt="${produit.nom}">
        <h3>${produit.nom}</h3>
        <p class="price">${produit.prix.toLocaleString()} FCFA</p>
        <button onclick="ajouterAuPanier('${produit.nom}', ${produit.prix})">
          Ajouter au panier
        </button>
      </div>
    `;

    if (produit.categorie === "electromenager") {
      zoneElectro.innerHTML += carte;
    } else {
      zoneUstensiles.innerHTML += carte;
    }
  });
  if (produitsFiltres.length === 0) {
    zoneElectro.innerHTML = `
      <div style="padding:40px;text-align:center;font-size:18px;">
        Aucun produit trouvé 😔
      </div>
    `;
  }

}

function afficherSuggestions() {

  const input = document.getElementById("searchInput");
  const box = document.getElementById("suggestions");

  if (!input || !box) return;

  const valeur = input.value.toLowerCase().trim();

  if (valeur === "") {
    box.style.display = "none";
    return;
  }

  const resultats = produits.filter(p =>
    p.nom.toLowerCase().includes(valeur)
  );

  box.innerHTML = "";

  if (resultats.length === 0) {
    box.innerHTML = `<div class="suggestion-item">Aucun produit trouvé</div>`;
  } else {
    resultats.forEach(p => {
      box.innerHTML += `
        <div class="suggestion-item"
          onclick="selectionnerSuggestion('${p.nom}')">
          ${p.nom}
        </div>
      `;
    });
  }

  box.style.display = "block";
}

function selectionnerSuggestion(nom) {
  document.getElementById("searchInput").value = nom;
  document.getElementById("suggestions").style.display = "none";
  rechercherProduit();
}

function augmenterQuantite(index) {
  panier[index].quantite += 1;
  sauvegarderPanier();
}

function diminuerQuantite(index) {

  if (panier[index].quantite > 1) {
    panier[index].quantite -= 1;
  } else {
    panier.splice(index, 1);
  }

  sauvegarderPanier();
}




function ouvrirCheckout() {

  if (panier.length === 0) {
    alert("Votre panier est vide !");
    return;
  }

  document.getElementById("checkoutModal").classList.add("active");
  document.getElementById("checkoutOverlay").classList.add("active");
}

function fermerCheckout() {
  document.getElementById("checkoutModal").classList.remove("active");
  document.getElementById("checkoutOverlay").classList.remove("active");
}

function confirmerCommande() {

  const nom = document.getElementById("clientNom").value.trim();
  const tel = document.getElementById("clientTel").value.trim();
  const ville = document.getElementById("clientVille").value.trim();
  const paiement = document.getElementById("modePaiement").value;

  if (!nom || !tel || !ville || !paiement) {
    alert("Veuillez remplir tous les champs !");
    return;
  }

  let message = `Bonjour Mimi Chop,%0A%0A`;
  message += `Nom : ${nom}%0A`;
  message += `Téléphone : ${tel}%0A`;
  message += `Ville : ${ville}%0A`;
  message += `Paiement : ${paiement}%0A%0A`;

  message += `Produits :%0A`;

  let total = 0;

  panier.forEach(item => {
    message += `- ${item.nom} (${item.quantite} x ${item.prix.toLocaleString()} FCFA)%0A`;
    total += item.prix * item.quantite;
  });

  let livraison = 1500;
  let totalFinal = total + livraison;

  message += `%0ASous-total : ${total.toLocaleString()} FCFA`;
  message += `%0ALivraison : ${livraison.toLocaleString()} FCFA`;
  message += `%0ATotal final : ${totalFinal.toLocaleString()} FCFA`;

  const numero = "22958601366";

  window.open(`https://wa.me/${numero}?text=${message}`, "_blank");

  fermerCheckout();
}


document.addEventListener("DOMContentLoaded", () => {

  const params = new URLSearchParams(window.location.search);

  if (params.get("success") === "true") {

    const message = document.getElementById("successMessage");

    if (message) {
      message.classList.add("show");

      setTimeout(() => {
        message.classList.remove("show");
      }, 4000);
    }

    // Nettoyer l'URL (supprime ?success=true)
    window.history.replaceState({}, document.title, "contact.html");
  }

});