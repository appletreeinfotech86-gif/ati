const menuButton = document.getElementById('menu');
const nav = document.getElementById('navlinks');
const coursesMenu = document.getElementById('coursesMenu');
const coursesBtn = document.getElementById('coursesBtn');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const opened = nav.classList.toggle('show');
    menuButton.setAttribute('aria-expanded', String(opened));
    menuButton.textContent = opened ? '✕' : '☰';
  });
}

if (coursesMenu && coursesBtn) {
  coursesBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const opened = coursesMenu.classList.toggle('open');
    coursesBtn.setAttribute('aria-expanded', String(opened));
  });

  document.addEventListener('click', (e) => {
    if (!coursesMenu.contains(e.target)) {
      coursesMenu.classList.remove('open');
      coursesBtn.setAttribute('aria-expanded', 'false');
    }
  });
}

if (nav) {
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('show');
      if (menuButton) {
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.textContent = '☰';
      }
      if (coursesMenu && coursesBtn) {
        coursesMenu.classList.remove('open');
        coursesBtn.setAttribute('aria-expanded', 'false');
      }
    });
  });
}

const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const courseSelect = document.getElementById('course');
document.querySelectorAll('[data-course]').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    if (courseSelect) {
      courseSelect.value = trigger.getAttribute('data-course');
    }
  });
});

const enquiryForm = document.getElementById('enquiryForm');
if (enquiryForm) {
  enquiryForm.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!this.reportValidity()) return;
    const name = document.getElementById('name').value.trim();
    const mobile = document.getElementById('mobile').value.trim();
    const course = document.getElementById('course').value;
    const message = document.getElementById('message').value.trim();
    const text = `Hello Apple Tree Infotech,\nName: ${name}\nMobile: ${mobile}\nCourse: ${course}\nMessage: ${message}`;
    window.open('https://wa.me/917503962162?text=' + encodeURIComponent(text), '_blank', 'noopener');
  });
}
