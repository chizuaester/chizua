document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile navigation toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('active');
      menuToggle.setAttribute('aria-expanded', isOpen);
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Gallery local image upload preview
  document.querySelectorAll('.gallery-item input[type="file"]').forEach(input => {
    input.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        const img = input.closest('.gallery-item').querySelector('img');
        if (img) img.src = event.target.result;
      };
      reader.readAsDataURL(file);
    });
  });

  // 3. Fee calculator
  const BASE_TOTAL = 850000;
  const checkboxes = document.querySelectorAll('.addons-list input[type="checkbox"]');
  const grandTotalEl = document.getElementById('grand-total');

  const updateTotal = () => {
    let total = BASE_TOTAL;
    checkboxes.forEach(cb => {
      if (cb.checked) {
        total += Number(cb.dataset.cost || 0);
      }
    });
    if (grandTotalEl) {
      grandTotalEl.textContent = `${total.toLocaleString('en-US')} TZS`;
    }
  };

  checkboxes.forEach(cb => cb.addEventListener('change', updateTotal));

  // 4. Contact form feedback
  const contactForm = document.getElementById('contact-form');
  const feedbackEl = document.getElementById('form-feedback');

  if (contactForm && feedbackEl) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      feedbackEl.textContent = 'Thank you! Your message has been received (demo mode).';
      contactForm.reset();
    });
  }

  // 5. Auto-update copyright year
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});