const menuBtn = document.getElementById('menu-btn');
const navList = document.querySelector('.list-item ul');

menuBtn.addEventListener('click', () => {
  navList.classList.toggle('active');
});
