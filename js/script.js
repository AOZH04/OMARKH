const hamburger = document.getElementById('hamburger');
const navMain   = document.getElementById('navMain');

hamburger.addEventListener('click', () => {
  const isOpen = navMain.classList.toggle('is_open');
  hamburger.classList.toggle('is_open', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
});
