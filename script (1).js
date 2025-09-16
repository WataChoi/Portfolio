// ========== Toggle Mobile Menu ==========
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
  navbar.classList.toggle('active');
  menuIcon.classList.toggle('bx-x'); // icon will change to X
};

// ========== Highlight Active Section ==========
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
  sections.forEach(sec => {
    let top = window.scrollY;
    let offset = sec.offsetTop - 150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute('id');

    if (top >= offset && top < offset + height) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
      });
    }
  });

  // ========== Sticky Header ==========
  let header = document.querySelector('.header');
  header.classList.toggle('sticky', window.scrollY > 100);

  // Close menu when click link (for mobile)
  navbar.classList.remove('active');
  menuIcon.classList.remove('bx-x');
};

// ========== Scroll Reveal Animation ==========
const revealElements = document.querySelectorAll('.home-content, .home-img, .about-img, .about-content, .certificate-box, .project-card, .contact form');

function revealOnScroll() {
  for (let i = 0; i < revealElements.length; i++) {
    let windowHeight = window.innerHeight;
    let elementTop = revealElements[i].getBoundingClientRect().top;
    let elementVisible = 150;

    if (elementTop < windowHeight - elementVisible) {
      revealElements[i].classList.add('active');
    } else {
      revealElements[i].classList.remove('active');
    }
  }
}

window.addEventListener("scroll", revealOnScroll);

// ========== Contact Form Alert ==========
const form = document.querySelector("form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thank you! Your message has been sent ✅");
  form.reset();
});
