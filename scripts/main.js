const burgerBtn = document.getElementById('burgerBtn');
  const mainNav = document.getElementById('mainNav');
  const menuOverlay = document.getElementById('menuOverlay');
  const navLinks = document.querySelectorAll('.nav-links a');
  const contactForm = document.querySelector('.contact-form');

  // Функция открытия/закрытия меню
  function toggleMenu() {
    burgerBtn.classList.toggle('active');
    mainNav.classList.toggle('open');
    menuOverlay.classList.toggle('active');
    document.body.classList.toggle('no-scroll');
  }

  // Функция принудительного закрытия меню
  function closeMenu() {
    burgerBtn.classList.remove('active');
    mainNav.classList.remove('open');
    menuOverlay.classList.remove('active');
    document.body.classList.remove('no-scroll');
  }

  // 1. Клик по кнопке бургера
  burgerBtn.addEventListener('click', toggleMenu);

  // 2. Клик по затемнённому фону закрывает меню
  menuOverlay.addEventListener('click', closeMenu);

  // 3. Клик по любому пункту меню закрывает его и плавно прокручивает к разделу
  navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // 4. Аккуратная обработка отправки формы (чтобы страница не перезагружалась впустую)
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you! Your message has been sent.');
    contactForm.reset();
  });