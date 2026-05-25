/* ==========================================================================
   3MNKY PREMIUM MENSWEAR — INTERACTION LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ===================== CUSTOM LOADER =====================
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.style.opacity = '0';
      loader.style.visibility = 'hidden';
    }, 1200); // Wait for the visual bar transition
  });

  // Backup loader safety
  setTimeout(() => {
    if (loader.style.opacity !== '0') {
      loader.style.opacity = '0';
      loader.style.visibility = 'hidden';
    }
  }, 3500);

  // ===================== SCROLL NAV EFFECT =====================
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('navbar--scrolled');
    } else {
      navbar.classList.remove('navbar--scrolled');
    }
  });

  // ===================== MOBILE NAV =====================
  const menuToggle = document.getElementById('menu-toggle');
  const menuClose = document.getElementById('menu-close');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  menuToggle.addEventListener('click', () => {
    mobileMenu.classList.add('active');
  });

  menuClose.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('active');
    });
  });

  // ===================== INQUIRY SYSTEM =====================
  const inquiryForm = document.getElementById('inquiry-form');
  const inquiryDropdown = document.getElementById('inq-item');

  // Triggering inquiry selection from product items
  document.querySelectorAll('.inquire-trigger-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const productName = btn.getAttribute('data-product');
      if (productName && inquiryDropdown) {
        inquiryDropdown.value = productName;
      }
      showToast(`Selected: ${productName} for Inquiry`);
    });
  });

  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const clientName = document.getElementById('inq-name').value;
      const clientItem = inquiryDropdown.value;
      
      showToast(`Thank you ${clientName}. Inquiry for ${clientItem} has been received.`);
      inquiryForm.reset();
    });
  }

  // ===================== PRODUCTS FILTER =====================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      filterBtns.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');

      const filterValue = e.target.dataset.filter;

      productCards.forEach(card => {
        if (filterValue === 'all' || card.dataset.category === filterValue) {
          card.style.display = 'block';
          setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'scale(1)'; }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => { card.style.display = 'none'; }, 300);
        }
      });
    });
  });



  // ===================== TOAST SYSTEM =====================
  const toast = document.getElementById('toast');
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('active');
    
    setTimeout(() => {
      toast.classList.remove('active');
    }, 3000);
  }

});
