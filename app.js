// 1. Pure JS Typing Text Animation
const typingElement = document.getElementById('typing-text');
const words = [
  'MERN Stack Developer',
  'Full Stack Developer',
  'Frontend Developer',
  'Backend Developer'
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  if (!typingElement) return;
  const currentWord = words[wordIndex];

  if (isDeleting) {
    typingElement.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typingElement.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;
  }

  let speed = isDeleting ? 50 : 90;

  if (!isDeleting && charIndex === currentWord.length) {
    speed = 1500; // Word poora hone par 1.5s rukega
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    speed = 300;
  }

  setTimeout(typeEffect, speed);
}
typeEffect();

// 2. Pure JS Scroll Reveal Animation (AOS Replacement)
const reveals = document.querySelectorAll('.reveal');

function revealOnScroll() {
  for (let i = 0; i < reveals.length; i++) {
    const windowHeight = window.innerHeight;
    const elementTop = reveals[i].getBoundingClientRect().top;
    const elementVisible = 100;

    if (elementTop < windowHeight - elementVisible) {
      reveals[i].classList.add('active');
    }
  }
}

window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); // Page load hone par jo samne hai woh foran dikhega

// 3. Mobile Hamburger Menu
const menuBtn = document.getElementById('menu-btn');
const navList = document.querySelector('.list-item ul');

if (menuBtn && navList) {
  menuBtn.addEventListener('click', () => {
    navList.classList.toggle('active');
  });
}
