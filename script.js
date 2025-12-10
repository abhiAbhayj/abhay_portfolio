// Update the theme switching function to use the new gradient
function toggletheme() {
  const html = document.documentElement;
  html.classList.toggle('dark');
  
  if (html.classList.contains('dark')) {
    document.body.className = 'overflow-x-hidden bg-gradient-to-br from-dark-start to-dark-end';
  } else {
    document.body.className = 'overflow-x-hidden bg-gradient-to-tr from-light-start to-light-end';
  }
  
  localStorage.setItem('darkMode', html.classList.contains('dark'));
}

function initTheme() {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const savedMode = localStorage.getItem('darkMode');
  
  if (savedMode === 'true' || (savedMode === null && prefersDark)) {
    document.documentElement.classList.add('dark');
    document.body.className = 'overflow-x-hidden bg-gradient-to-br from-dark-start to-dark-end';
  } else {
    document.body.className = 'overflow-x-hidden bg-gradient-to-tr from-light-start to-light-end';
  }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', initTheme);

// Mobile menu functions
function openMenu() {
  document.getElementById("sidemenu").classList.remove("translate-x-full");
}
function closeMenu() {
  document.getElementById("sidemenu").classList.add("translate-x-full");
}

/// ——— Modern & Elegant Cursor Trail ———
const cursorDot = document.createElement("div");
cursorDot.classList.add("cursor-dot");
document.body.appendChild(cursorDot);

let mouseX = 0;
let mouseY = 0;
let dotX = 0;
let dotY = 0;
const speed = 0.15; // Smoothness (lower = smoother but laggy, 0.1–0.2 is ideal)

function updateCursor() {
  // Smooth follow effect
  dotX += (mouseX - dotX) * speed;
  dotY += (mouseY - dotY) * speed;

  cursorDot.style.left = `${dotX}px`;
  cursorDot.style.top = `${dotY}px`;

  requestAnimationFrame(updateCursor);
}

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

// Hover effects on interactive elements
const hoverables = document.querySelectorAll("a, button, input, textarea, [onclick]");

hoverables.forEach(el => {
  el.addEventListener("mouseenter", () => cursorDot.classList.add("hover"));
  el.addEventListener("mouseleave", () => cursorDot.classList.remove("hover"));
});

// Optional: Hide default cursor (uncomment if you want full custom cursor)
// document.body.style.cursor = "none";

// Start animation loop
updateCursor();
// Contact form handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const response = await fetch('https://formspree.io/f/your-form-id', {
      method: 'POST',
      body: formData,
      headers: {
        'Accept': 'application/json'
      }
    });
    
    if (response.ok) {
      document.getElementById('successMessage').classList.remove('hidden');
      this.reset();
      setTimeout(() => {
        document.getElementById('successMessage').classList.add('hidden');
      }, 5000);
    } else {
      alert('Error submitting form. Please try again.');
    }
  });
}

// Smooth scrolling with offset for fixed header
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    
    if (targetElement) {
      const headerOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
  const sidemenu = document.getElementById('sidemenu');
  const menuButton = document.querySelector('[onclick="openMenu()"]');
  
  if (!sidemenu.contains(e.target) && e.target !== menuButton && !menuButton.contains(e.target)) {
    closeMenu();
  }
});

// Cool hover effect on mobile menu items
document.querySelectorAll('#sidemenu .menu-item').forEach(item => {
  item.addEventListener('mouseenter', () => {
    const bg1 = document.getElementById('bgEffect1');
    const bg2 = document.getElementById('bgEffect2');
    
    bg1.style.opacity = '1';
    bg2.style.opacity = '1';
    bg1.style.transform = 'scale(1.8) translateX(-10%)';
    bg2.style.transform = 'scale(1.5) translateY(10%)';
  });

  item.addEventListener('mouseleave', () => {
    const bg1 = document.getElementById('bgEffect1');
    const bg2 = document.getElementById('bgEffect2');
    
    bg1.style.opacity = '0';
    bg2.style.opacity = '0';
    bg1.style.transform = 'scale(1.5)';
    bg2.style.transform = 'scale(1.25)';
  });
});

// project hidden logic
document.getElementById('viewAllBtn').addEventListener('click', function() {
  const hiddenProjects = document.querySelectorAll('#extraProject, .project-card.hidden');
  const btn = this;

  hiddenProjects.forEach((project, index) => {
    setTimeout(() => {
      project.classList.remove('hidden', 'opacity-0', 'translate-y-10');
      project.classList.add('opacity-100', 'translate-y-0');
    }, index * 200); // Staggered animation
  });

  // Change button text after click
  btn.innerHTML = 'All Projects Loaded <i class="fas fa-check"></i>';
  btn.disabled = true;
  btn.classList.add('bg-green-500');
});

// REAL WORKING CONTACT FORM 
document.getElementById('contactForm').addEventListener('submit', async function(e) {
  e.preventDefault();

  const btn = document.getElementById('submitBtn');
  const originalText = btn.innerHTML;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Sending...';
  btn.disabled = true;

  try {
    const response = await fetch('https://formspree.io/f/mvgewqrb', {
      method: 'POST',
      body: new FormData(this),
      headers: { 'Accept': 'application/json' }
    });

    if (response.ok) {
      this.reset();
      const successMsg = document.getElementById('successMessage');
      successMsg.classList.remove('hidden');
      successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      setTimeout(() => successMsg.classList.add('hidden'), 6000);
    } else {
      // Show exact error for debugging
      const errorText = await response.text();
      console.error('Formspree Error:', errorText); // Check browser console (F12)
      alert(`Submission failed: ${response.status} - ${errorText}. Check console for details.`);
    }
  } catch (error) {
    console.error('Network Error:', error);
    alert('No internet connection. Please check your network and try again.');
  } finally {
    btn.innerHTML = originalText;
    btn.disabled = false;
  }
});