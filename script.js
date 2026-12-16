/* ===== МОБИЛЬНОЕ МЕНЮ ===== */
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');

burger.addEventListener('click', () => {
  menu.classList.toggle('open');
});

// Закрывать меню при клике по ссылке
menu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => menu.classList.remove('open'));
});

/* ===== ФОРМА ЗАЯВКИ ===== */
const form = document.getElementById('leadForm');
const errName = document.getElementById('errName');
const errContact = document.getElementById('errContact');
const successMsg = document.getElementById('successMsg');

form.addEventListener('submit', function (e) {
  e.preventDefault();
  let valid = true;

  const name = document.getElementById('name').value.trim();
  const contact = document.getElementById('contact').value.trim();

  // Проверка имени
  if (name.length < 2) {
    errName.style.display = 'block';
    valid = false;
  } else {
    errName.style.display = 'none';
  }
// Доработка валидации формы заявки (ветка new-feature)
  // Проверка телефона или e-mail
  const phoneRe = /^[+\d][\d\s\-()]{6,}$/;
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!phoneRe.test(contact) && !emailRe.test(contact)) {
    errContact.style.display = 'block';
    valid = false;
  } else {
    errContact.style.display = 'none';
  }

  if (!valid) return;

  // Имитация отправки (в реальном проекте — fetch на backend)
  successMsg.style.display = 'block';
  form.reset();

  setTimeout(() => {
    successMsg.style.display = 'none';
  }, 5000);
});
