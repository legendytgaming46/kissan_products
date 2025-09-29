document.addEventListener("DOMContentLoaded", function() {
    // Smooth scroll navigation
    document.querySelectorAll('nav ul li a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            if (!href.startsWith("#")) return; // skip non-anchor links
            const targetID = href.substring(1);
            const targetSection = document.getElementById(targetID);
            if (targetSection) {
                const headerOffset = 100;
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                window.scrollTo({ top: offsetPosition, behavior: "smooth" });
            }
        });
    });

    // Modals
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.querySelector('.btn-signup'); // your signup button
    const loginModal = document.getElementById('loginModal');
    const signupModal = document.getElementById('signupModal');
    const closeBtns = document.querySelectorAll('.close-modal');

    // Open modals
    loginBtn.addEventListener('click', () => loginModal.style.display = 'flex');
    signupBtn.addEventListener('click', () => signupModal.style.display = 'flex');

    // Close modals on close button click
    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            loginModal.style.display = 'none';
            signupModal.style.display = 'none';
        });
    });

    // Close modals when clicking outside modal content
    window.addEventListener('click', (e) => {
        if (e.target === loginModal) loginModal.style.display = 'none';
        if (e.target === signupModal) signupModal.style.display = 'none';
    });

    // Switch between Login and Signup modals
    document.getElementById('switchToSignup').addEventListener('click', (e) => {
        e.preventDefault();
        loginModal.style.display = 'none';
        signupModal.style.display = 'flex';
    });
    document.getElementById('switchToLogin').addEventListener('click', (e) => {
        e.preventDefault();
        signupModal.style.display = 'none';
        loginModal.style.display = 'flex';
    });
});
// Alternative close functionality - add this to your script.js
document.addEventListener('DOMContentLoaded', function() {
    // Your existing code...
    
    // Additional close functionality specifically for signup modal
    const signupCloseBtn = document.querySelector('#signupModal .close-modal');
    const signupModal = document.getElementById('signupModal');
    
    if (signupCloseBtn && signupModal) {
        signupCloseBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            signupModal.style.display = 'none';
        });
    }
    
    // Close when clicking outside the modal content
    signupModal.addEventListener('click', function(e) {
        if (e.target === signupModal) {
            signupModal.style.display = 'none';
        }
    });
});
  const buttons = document.querySelectorAll(".category-btn");
  const sections = document.querySelectorAll(".product-section");

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      // active button highlight
      buttons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");

      const category = button.getAttribute("data-category");

      sections.forEach(section => {
        if (category === "all") {
          section.style.display = "block";
        } else {
          if (section.classList.contains(category)) {
            section.style.display = "block";
          } else {
            section.style.display = "none";
          }
        }
      });
    });
  });
