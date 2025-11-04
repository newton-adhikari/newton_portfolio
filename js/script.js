// ===== Typed.js =====
document.addEventListener("DOMContentLoaded", () => {
  new Typed('#typed', {
    strings: ["Software Engineer", "Backend Developer", "AI/ML Enthusiast", "Tech Problem Solver"],
    typeSpeed: 60,
    backSpeed: 50,
    loop: true
  });
});

// ===== Dark Mode Toggle =====
const toggleBtn = document.getElementById('darkModeToggle');
toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  toggleBtn.innerHTML = document.body.classList.contains('dark') 
    ? '<i class="fas fa-sun"></i>' 
    : '<i class="fas fa-moon"></i>';
});

// ===== Smooth Scroll Active Link =====
const sections = document.querySelectorAll('section, header');
const navLinks = document.querySelectorAll('.nav-links li a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 80;
    if (scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
});

// Animate all progress bars when scrolling
const progressBars = document.querySelectorAll('.progress-fill');

function animateSkills() {
  const skillsSection = document.getElementById('skills');
  const sectionPos = skillsSection.getBoundingClientRect().top;
  const screenPos = window.innerHeight / 1.2;

  if (sectionPos < screenPos) {
    progressBars.forEach(bar => {
      bar.style.width = bar.dataset.fill;
    });
    window.removeEventListener('scroll', animateSkills);
  }
}

window.addEventListener('scroll', animateSkills);
animateSkills(); // in case section is visible on load

