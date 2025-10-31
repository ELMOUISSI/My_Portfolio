// === AOS Init ===
AOS.init({ duration: 800, once: true });

// === Typed.js ===
const typed = new Typed('#typed-text', {
  strings: [
    "Développeur Web Full Stack 💻",
    "Spécialisé en React.js & Node.js 🚀",
    "Créateur de solutions digitales modernes ⚡"
  ],
  typeSpeed: 50,
  backSpeed: 30,
  backDelay: 1500,
  loop: true
});

// === Barres de compétences ===
const skillBars = document.querySelectorAll('.skill-bar span');
window.addEventListener('scroll', () => {
  const trigger = window.innerHeight * 0.85;
  skillBars.forEach(bar => {
    const rect = bar.getBoundingClientRect();
    if (rect.top < trigger) bar.style.width = bar.dataset.width;
  });
});

// === Mode sombre / clair ===
const toggleBtn = document.getElementById('theme-toggle');
const currentTheme = localStorage.getItem('theme');

// Charger le thème précédent
if (currentTheme === 'dark') {
  document.body.classList.add('dark-mode');
  toggleBtn.textContent = '☀️';
}

// Toggle du thème
toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  const isDark = document.body.classList.contains('dark-mode');
  toggleBtn.textContent = isDark ? '☀️' : '🌙';
  toggleBtn.classList.add('rotate');

  setTimeout(() => toggleBtn.classList.remove('rotate'), 300);

  // Sauvegarde du choix
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// === Footer année ===
document.getElementById('year').textContent = new Date().getFullYear();

// === Formulaire de contact ===
const form = document.getElementById('contactForm');
form.addEventListener('submit', e => {
  e.preventDefault();
  const alertBox = document.getElementById('formAlert');
  alertBox.style.display = 'block';
  alertBox.className = 'alert alert-success';
  alertBox.textContent = 'Merci ! Votre message a bien été envoyé.';
  form.reset();
});
