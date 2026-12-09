/**
 * contact.js
 * Handles contact form validation and FAQ accordion
 */

// ============================= CONTACT FORM VALIDATION =============================
document.addEventListener('DOMContentLoaded', function() {
  const contactForm = document.getElementById('contactForm');
  const contactSuccess = document.getElementById('contactSuccess');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Clear previous errors
      clearErrors();
      
      // Get form values
      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const phone = document.getElementById('contactPhone').value.trim();
      const message = document.getElementById('contactMessage').value.trim();
      const consent = document.getElementById('contactConsent').checked;
      
      let isValid = true;
      
      // Validate name
      if (name === '') {
        showError('nameError', 'Nama lengkap wajib diisi');
        isValid = false;
      } else if (name.length < 3) {
        showError('nameError', 'Nama minimal 3 karakter');
        isValid = false;
      }
      
      // Validate email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (email === '') {
        showError('emailError', 'Email wajib diisi');
        isValid = false;
      } else if (!emailRegex.test(email)) {
        showError('emailError', 'Format email tidak valid');
        isValid = false;
      }
      
      // Validate phone
      const phoneRegex = /^[\d\s\+\-\(\)]+$/;
      if (phone === '') {
        showError('phoneError', 'Nomor telepon wajib diisi');
        isValid = false;
      } else if (!phoneRegex.test(phone) || phone.replace(/\D/g, '').length < 10) {
        showError('phoneError', 'Nomor telepon tidak valid (minimal 10 digit)');
        isValid = false;
      }
      
      // Validate message
      if (message === '') {
        showError('messageError', 'Pesan wajib diisi');
        isValid = false;
      } else if (message.length < 20) {
        showError('messageError', 'Pesan minimal 20 karakter');
        isValid = false;
      }
      
      // Validate consent
      if (!consent) {
        showError('consentError', 'Anda harus menyetujui untuk dihubungi');
        isValid = false;
      }
      
      // If all validations pass
      if (isValid) {
        // Simulate form submission
        const submitButton = contactForm.querySelector('button[type="submit"]');
        submitButton.disabled = true;
        submitButton.innerHTML = '<svg class="icon spinning" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg> Mengirim...';
        
        // Simulate API call
        setTimeout(() => {
          // Hide form, show success message
          contactForm.style.display = 'none';
          contactSuccess.style.display = 'block';
          
          // Scroll to success message
          contactSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
          
          // Reset form after 3 seconds and show it again
          setTimeout(() => {
            contactForm.reset();
            contactForm.style.display = 'block';
            contactSuccess.style.display = 'none';
            submitButton.disabled = false;
            submitButton.innerHTML = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg> Kirim Pesan';
          }, 5000);
        }, 1500);
      }
    });
  }
  
  // Helper functions
  function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
      errorElement.textContent = message;
      errorElement.style.display = 'block';
      
      // Add error class to input
      const input = errorElement.previousElementSibling;
      if (input) {
        input.classList.add('error');
      }
    }
  }
  
  function clearErrors() {
    const errorElements = document.querySelectorAll('.form-error');
    errorElements.forEach(el => {
      el.textContent = '';
      el.style.display = 'none';
    });
    
    const inputs = document.querySelectorAll('.form-input, input[type="checkbox"]');
    inputs.forEach(input => {
      input.classList.remove('error');
    });
  }
  
  // Real-time validation
  const inputs = contactForm.querySelectorAll('.form-input, input[type="checkbox"]');
  inputs.forEach(input => {
    input.addEventListener('blur', function() {
      // Clear error on focus out if input is now valid
      const errorId = input.id + 'Error';
      const errorElement = document.getElementById(errorId);
      
      if (input.value.trim() !== '' || input.checked) {
        if (errorElement) {
          errorElement.style.display = 'none';
        }
        input.classList.remove('error');
      }
    });
  });
});

// ============================= FAQ ACCORDION =============================
document.addEventListener('DOMContentLoaded', function() {
  const faqQuestions = document.querySelectorAll('.faq-question');
  
  faqQuestions.forEach(question => {
    question.addEventListener('click', function() {
      const faqItem = this.parentElement;
      const answer = faqItem.querySelector('.faq-answer');
      const icon = this.querySelector('.faq-icon');
      const isExpanded = this.getAttribute('aria-expanded') === 'true';
      
      // Close all other FAQ items
      faqQuestions.forEach(q => {
        if (q !== question) {
          const otherItem = q.parentElement;
          const otherAnswer = otherItem.querySelector('.faq-answer');
          const otherIcon = q.querySelector('.faq-icon');
          
          q.setAttribute('aria-expanded', 'false');
          otherItem.classList.remove('active');
          otherAnswer.style.maxHeight = null;
          otherIcon.style.transform = 'rotate(0deg)';
        }
      });
      
      // Toggle current FAQ item
      if (isExpanded) {
        this.setAttribute('aria-expanded', 'false');
        faqItem.classList.remove('active');
        answer.style.maxHeight = null;
        icon.style.transform = 'rotate(0deg)';
      } else {
        this.setAttribute('aria-expanded', 'true');
        faqItem.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
        icon.style.transform = 'rotate(180deg)';
      }
    });
  });
});

// ============================= SMOOTH SCROLL FOR ANCHOR LINKS =============================
document.addEventListener('DOMContentLoaded', function() {
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  
  anchorLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
        
        // Update URL without jumping
        if (history.pushState) {
          history.pushState(null, null, targetId);
        }
      }
    });
  });
});
