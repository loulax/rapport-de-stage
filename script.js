// Déplacement fluide (smoothing) du curseur customisé
const cursor = document.querySelector('.custom-cursor');
let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX - 10;
  mouseY = e.clientY - 10;
});

function animateCursor() {
  // Lissage : 0.15 permet un suivi fluide sans saccades
  cursorX += (mouseX - cursorX) * 0.15;
  cursorY += (mouseY - cursorY) * 0.15;

  if (cursor) {
    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';
  }

  requestAnimationFrame(animateCursor);
}
// Démarrage de l'animation du curseur
animateCursor();

// Grossissement du pointeur au survol des éléments cliquables
document.querySelectorAll('a, button, .card, input[type="submit"]').forEach(elem => {
  elem.addEventListener('mouseenter', () => {
    if (cursor) cursor.style.transform = 'scale(1.4)';
  });
  elem.addEventListener('mouseleave', () => {
    if (cursor) cursor.style.transform = 'scale(1)';
  });
});

// Soumission Ajax pour le formulaire Formspree
const contactForm = document.getElementById("my-form");
if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = document.getElementById("submit-btn");
    btn.innerText = "ENVOI EN COURS...";
    btn.disabled = true;

    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: new FormData(contactForm),
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        contactForm.style.display = "none";
        document.getElementById("success-message").style.display = "block";
      } else {
        throw new Error();
      }
    } catch (error) {
      btn.innerText = "ERREUR DE LIEN";
      btn.disabled = false;
      alert("Erreur ! L'identifiant du formulaire est incorrect ou non configuré.");
    }
  });
}