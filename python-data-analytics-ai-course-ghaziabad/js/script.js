const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
    const opened = navLinks.classList.toggle('show');
    menuBtn.setAttribute('aria-expanded', String(opened));
    menuBtn.innerHTML = opened
      ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i>'
      : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('show');
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
    });
  });
}

// Expandable Course Syllabus Modules
const moduleCards = Array.from(document.querySelectorAll('.module-card'));
const toggleAllBtn = document.getElementById('toggleAllModules');

function setModuleState(card, open) {
  const btn = card.querySelector('.module-head');
  const body = card.querySelector('.module-body');
  if (!btn || !body) return;
  card.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', String(open));
  body.hidden = !open;
}

moduleCards.forEach((card) => {
  const btn = card.querySelector('.module-head');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const nextState = !card.classList.contains('open');
    setModuleState(card, nextState);
  });
});

if (toggleAllBtn) {
  toggleAllBtn.addEventListener('click', () => {
    const allOpen = moduleCards.every((card) => card.classList.contains('open'));
    const targetOpen = !allOpen;
    moduleCards.forEach((card) => setModuleState(card, targetOpen));
    toggleAllBtn.textContent = targetOpen ? 'Collapse All Modules' : 'Expand All Modules';
  });
}

// Download Course Curriculum
const downloadBtn = document.getElementById('downloadCurriculum');
const curriculumFeedback = document.getElementById('curriculumFeedback');

if (downloadBtn) {
  downloadBtn.addEventListener('click', () => {
    const syllabus = [
      'APPLE TREE INFOTECH - PYTHON WITH DATA ANALYTICS AND AI COURSE (GHAZIABAD)',
      'Location: RDC, Raj Nagar, Ghaziabad, Uttar Pradesh, India',
      'Website: https://www.appletreeinfotech.com',
      'Call / WhatsApp: +91 75039 62162',
      '',
      'MODULE 01 - PYTHON PROGRAMMING',
      '- Introduction to Python, Variables & Data Types, Operators, Conditional Statements, Loops',
      '- Functions, Lists & Tuples, Dictionaries & Sets, File Handling, Exception Handling, OOP',
      '',
      'MODULE 02 - PYTHON LIBRARIES',
      '- NumPy, Pandas, Matplotlib, Seaborn, Plotly, Data Manipulation, Cleaning & Transformation',
      '',
      'MODULE 03 - SQL DATABASE',
      '- SQL & Database Concepts, SELECT, WHERE & ORDER BY, GROUP BY, Joins, Subqueries, Aggregates',
      '',
      'MODULE 04 - EXCEL FOR DATA ANALYTICS',
      '- Excel Fundamentals, Advanced Excel, VLOOKUP & XLOOKUP, Pivot Tables, Cleaning, Charts, Formatting',
      '',
      'MODULE 05 - POWER BI',
      '- Power BI Introduction, Power Query, Data Modelling, DAX, Data Visualization, Dashboards & Reports',
      '',
      'MODULE 06 - STATISTICS FOR DATA ANALYTICS',
      '- Descriptive Statistics, Mean/Median/Mode, Probability, Variance & SD, Correlation, Hypothesis Testing',
      '',
      'MODULE 07 - MACHINE LEARNING',
      '- Supervised & Unsupervised Learning, Linear & Logistic Regression, Decision Trees, Random Forest, Scikit-learn',
      '',
      'MODULE 08 - ARTIFICIAL INTELLIGENCE',
      '- AI & Generative AI Fundamentals, ChatGPT, Prompt Engineering, AI Tools, AI-assisted Data Analysis, LLMs, Responsible AI',
      '',
      'MODULE 09 - REAL-WORLD PROJECTS',
      '- Sales Data Analysis, Customer Behaviour Analysis, Business Intelligence Dashboard, Student Performance Analysis, ML Prediction, AI-Powered Data Analysis',
      '',
      'Enquire on WhatsApp: https://wa.me/917503962162'
    ].join('\n');

    const blob = new Blob([syllabus], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Apple-Tree-Infotech-Python-Data-Analytics-AI-Curriculum.txt';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);

    if (curriculumFeedback) {
      curriculumFeedback.textContent = 'Course curriculum summary downloaded.';
    }
  });
}

// Testimonial Slider
const slides = Array.from(document.querySelectorAll('.testimonial-slide'));
const dots = Array.from(document.querySelectorAll('.dot'));
const prevSlide = document.getElementById('prevSlide');
const nextSlide = document.getElementById('nextSlide');
let slideIndex = 0;

function renderSlide(idx) {
  if (!slides.length) return;
  slideIndex = (idx + slides.length) % slides.length;
  slides.forEach((s, i) => s.classList.toggle('active', i === slideIndex));
  dots.forEach((d, i) => {
    d.classList.toggle('active', i === slideIndex);
    d.setAttribute('aria-selected', String(i === slideIndex));
  });
}

if (prevSlide) prevSlide.addEventListener('click', () => renderSlide(slideIndex - 1));
if (nextSlide) nextSlide.addEventListener('click', () => renderSlide(slideIndex + 1));
dots.forEach((dot, i) => dot.addEventListener('click', () => renderSlide(i)));

// FAQ Accordion
document.querySelectorAll('.faq-item').forEach((item) => {
  const btn = item.querySelector('.faq-q');
  const ans = item.querySelector('.faq-a');
  if (!btn || !ans) return;

  btn.addEventListener('click', () => {
    const opened = item.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(opened));
    ans.hidden = !opened;
  });
});

// Admission Enquiry Form Validation & WhatsApp Redirect
const enquiryForm = document.getElementById('admissionForm');
const formFeedback = document.getElementById('formFeedback');

if (enquiryForm) {
  enquiryForm.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!this.reportValidity()) return;

    const fullName = document.getElementById('studentName').value.trim();
    const mobile = document.getElementById('mobileNumber').value.trim();
    const email = document.getElementById('emailAddress').value.trim();
    const qualification = document.getElementById('qualification').value.trim();
    const course = document.getElementById('courseSelect').value;
    const mode = document.getElementById('trainingMode').value;
    const message = document.getElementById('enquiryMessage').value.trim();

    const digits = mobile.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      if (formFeedback) {
        formFeedback.textContent = 'Please enter a valid 10-digit mobile number.';
        formFeedback.classList.add('error');
      }
      document.getElementById('mobileNumber').focus();
      return;
    }

    if (formFeedback) {
      formFeedback.classList.remove('error');
      formFeedback.textContent = 'Validation successful! Opening WhatsApp with your enquiry details...';
    }

    const whatsappText = [
      'Hello Apple Tree Infotech,',
      `Name: ${fullName}`,
      `Mobile: ${mobile}`,
      `Email: ${email}`,
      `Qualification: ${qualification}`,
      `Course: ${course}`,
      `Preferred Training Mode: ${mode}`,
      `Message: ${message || 'Please share course schedule and fee details.'}`
    ].join('\n');

    window.open('https://wa.me/917503962162?text=' + encodeURIComponent(whatsappText), '_blank', 'noopener');
  });
}

const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
