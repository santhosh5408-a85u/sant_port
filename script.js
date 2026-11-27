// Set current year dynamically in footer
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Mobile navigation toggle
const menuToggle = document.getElementById('menuToggle');
const nav = document.querySelector('.nav');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
  });

  // Close mobile navigation when a nav link is clicked
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
    });
  });
}

// Active navigation highlight on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function highlightNavOnScroll() {
  const scrollY = window.pageYOffset;

  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 100;
    const sectionId = current.getAttribute('id');

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', highlightNavOnScroll);

// ==========================================================================
// EmailJS Contact Form Integration
// ==========================================================================
const EMAILJS_CONFIG = {
  publicKey: 'XWDU9WKUK828e9RF3',
  serviceId: 'service_h8qrk39',
  templateId: 'template_cicxd59',
  destinationEmail: 'sathosh.gouda5408@gmail.com'
};

// Initialize EmailJS with public key
if (window.emailjs) {
  emailjs.init(EMAILJS_CONFIG.publicKey);
}

const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const formStatus = document.getElementById('formStatus');

if (contactForm && submitBtn && formStatus) {
  let isSubmitting = false;

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Prevent duplicate submissions
    if (isSubmitting) return;

    const nameInput = document.getElementById('userName');
    const emailInput = document.getElementById('userEmail');
    const subjectInput = document.getElementById('userSubject');
    const messageInput = document.getElementById('userMessage');

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const subject = subjectInput.value.trim();
    const message = messageInput.value.trim();

    // Reset status message
    formStatus.className = 'form-status';
    formStatus.textContent = '';

    // Field validation
    if (!name || !email || !subject || !message) {
      formStatus.className = 'form-status error';
      formStatus.textContent = 'Please fill in all required fields.';
      return;
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      formStatus.className = 'form-status error';
      formStatus.textContent = 'Please enter a valid email address.';
      emailInput.focus();
      return;
    }

    // Prepare template params mapping to standard EmailJS variables
    const templateParams = {
      name: name,
      from_name: name,
      user_name: name,
      email: email,
      from_email: email,
      user_email: email,
      reply_to: email,
      subject: subject,
      user_subject: subject,
      message: message,
      user_message: message,
      to_email: EMAILJS_CONFIG.destinationEmail
    };

    // Update UI state for sending
    isSubmitting = true;
    submitBtn.disabled = true;
    const originalBtnText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';

    try {
      if (!window.emailjs) {
        throw new Error('EmailJS SDK is not available');
      }

      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        templateParams,
        EMAILJS_CONFIG.publicKey
      );

      // Successful delivery
      formStatus.className = 'form-status success';
      formStatus.textContent = "Message sent successfully. I'll get back to you soon.";
      contactForm.reset();
    } catch (err) {
      console.error('EmailJS error:', err);
      formStatus.className = 'form-status error';
      formStatus.textContent = 'Something went wrong. Please try again.';
      // Entered form data is deliberately kept on error
    } finally {
      isSubmitting = false;
      submitBtn.disabled = false;
      submitBtn.textContent = originalBtnText;
    }
  });
}
