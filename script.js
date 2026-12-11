const menuButton = document.getElementById('menu');
const nav = document.getElementById('navlinks');
const coursesMenu = document.getElementById('coursesMenu');
const coursesBtn = document.getElementById('coursesBtn');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const opened = nav.classList.toggle('show');
    menuButton.setAttribute('aria-expanded', String(opened));
    menuButton.innerHTML = opened ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i>' : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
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
        menuButton.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
      }
      if (coursesMenu && coursesBtn) {
        coursesMenu.classList.remove('open');
        coursesBtn.setAttribute('aria-expanded', 'false');
      }
    });
  });
}

// Accessible FAQ Accordion
document.querySelectorAll('.faq-item').forEach((item) => {
  const btn = item.querySelector('.faq-q');
  const panel = item.querySelector('.faq-a');
  if (!btn || !panel) return;

  btn.addEventListener('click', () => {
    const isOpen = item.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(isOpen));
    panel.hidden = !isOpen;
  });
});

// Testimonial Slider
const slides = Array.from(document.querySelectorAll('.testimonial-slide'));
const dots = Array.from(document.querySelectorAll('.dot'));
const prevBtn = document.getElementById('prevTestimonial');
const nextBtn = document.getElementById('nextTestimonial');
let currentSlide = 0;

function showSlide(index) {
  if (!slides.length) return;
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle('active', i === currentSlide));
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === currentSlide);
    dot.setAttribute('aria-selected', String(i === currentSlide));
  });
}

if (prevBtn) prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
if (nextBtn) nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
dots.forEach((dot, idx) => dot.addEventListener('click', () => showSlide(idx)));

// Download Curriculum Summary
const downloadBtn = document.getElementById('downloadCurriculum');
const downloadStatus = document.getElementById('curriculumStatus');

if (downloadBtn) {
  downloadBtn.addEventListener('click', () => {
    const curriculumText = [
      'APPLE TREE INFOTECH - GENERATIVE AI TRAINING COURSE (GHAZIABAD)',
      'Location: RDC, Raj Nagar, Ghaziabad, Uttar Pradesh, India',
      'Website: https://www.appletreeinfotech.com',
      'Call / WhatsApp: +91 75039 62162',
      '',
      'COURSE MODULES (14 MODULES):',
      '01. Introduction to Artificial Intelligence',
      '02. Python Programming',
      '03. Machine Learning Fundamentals',
      '04. Deep Learning Basics',
      '05. Generative AI Fundamentals',
      '06. Large Language Models (LLMs)',
      '07. ChatGPT Training',
      '08. Prompt Engineering',
      '09. AI Image Generation',
      '10. AI Content Generation',
      '11. AI Tools and Automation',
      '12. AI APIs and Integration',
      '13. Building AI Applications',
      '14. Live Projects',
      '',
      'PRACTICAL PROJECTS:',
      '- AI Chatbot',
      '- AI Content Generator',
      '- AI Resume Builder',
      '- AI Image Generator',
      '- AI Research Assistant',
      '- AI Data Analysis Assistant',
      '',
      'Enquire on WhatsApp: https://wa.me/917503962162'
    ].join('\n');

    const blob = new Blob([curriculumText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Apple-Tree-Infotech-Generative-AI-Curriculum.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    if (downloadStatus) {
      downloadStatus.textContent = 'Course curriculum summary downloaded.';
    }
  });
}

// Enquiry Form Validation & WhatsApp Integration
const genAiForm = document.getElementById('genAiEnquiryForm');
const formFeedback = document.getElementById('formFeedback');

if (genAiForm) {
  genAiForm.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!this.reportValidity()) return;

    const fullName = document.getElementById('fullName').value.trim();
    const mobile = document.getElementById('mobileNumber').value.trim();
    const email = document.getElementById('emailAddress').value.trim();
    const course = document.getElementById('selectCourse').value;
    const qualification = document.getElementById('qualification').value.trim();
    const message = document.getElementById('enquiryMessage').value.trim();

    const text = [
      'Hello Apple Tree Infotech,',
      `Name: ${fullName}`,
      `Mobile: ${mobile}`,
      `Email: ${email}`,
      `Course: ${course}`,
      `Education Qualification: ${qualification}`,
      `Message: ${message || 'Please share batch schedule and fee details.'}`
    ].join('\n');

    if (formFeedback) {
      formFeedback.textContent = 'Opening WhatsApp with your enquiry details...';
    }
    window.open('https://wa.me/917503962162?text=' + encodeURIComponent(text), '_blank', 'noopener');
  });
}

const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
