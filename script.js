// Toggle menu on mobile
const menuBtn = document.getElementById('menuBtn');
const mainNav = document.getElementById('mainNav');

menuBtn.addEventListener('click', () => {
  if (mainNav.style.display === 'flex') {
    mainNav.style.display = 'none';
  } else {
    mainNav.style.display = 'flex';
  }
});
