// Language configuration
const translations = {
  id: {
    // Navigation
    'Beranda': 'Beranda',
    'Tentang': 'Tentang',
    'Layanan': 'Layanan',
    'Proses': 'Proses',
    'Mitra': 'Mitra',
    'Kontak': 'Kontak',

    // Hero Section
    'YOUR DIGITAL TRANSFORMATION PARTNER': 'YOUR DIGITAL TRANSFORMATION PARTNER',
    'Perusahaan teknologi informasi yang berkomitmen untuk mendorong transformasi digital di Indonesia. Berdiri dengan visi menjadi mitra terpercaya dalam solusi teknologi terdepan.': 'Perusahaan teknologi informasi yang berkomitmen untuk mendorong transformasi digital di Indonesia. Berdiri dengan visi menjadi mitra terpercaya dalam solusi teknologi terdepan.',
    'Tahun Berdiri': 'Tahun Berdiri',
    'Nomor SKT': 'Nomor SKT',
    'Pelajari Lebih Lanjut': 'Pelajari Lebih Lanjut',
    'Portfolio': 'Portfolio',
    'Download Portfolio': 'Download Portfolio',

    // Hero Visual Cards
    'Digital Innovation': 'Inovasi Digital',
    'Network Solutions': 'Solusi Jaringan',

    // About Section
    'Visi & Misi': 'Visi & Misi',
    'VISI': 'VISI',
    'Menjadi perusahaan teknologi terdepan yang mengakselerasi transformasi digital di Indonesia, memberikan solusi IT yang inovatif dan terpercaya untuk mendukung kesuksesan bisnis di era digital.': 'Menjadi perusahaan teknologi terdepan yang mengakselerasi transformasi digital di Indonesia, memberikan solusi IT yang inovatif dan terpercaya untuk mendukung kesuksesan bisnis di era digital.',
    'Memberikan Solusi IT Terpadu': 'Memberikan Solusi IT Terpadu',
    'Menyediakan layanan hardware dan software yang berkualitas tinggi dengan dukungan teknis profesional': 'Menyediakan layanan hardware dan software yang berkualitas tinggi dengan dukungan teknis profesional',
    'Mendorong Transformasi Digital': 'Mendorong Transformasi Digital',
    'Mengimplementasikan teknologi ERP dan sistem informasi terdepan untuk produktivitas optimal': 'Mengimplementasikan teknologi ERP dan sistem informasi terdepan untuk produktivitas optimal',
    'Mengembangkan Software & Aplikasi': 'Mengembangkan Software & Aplikasi',
    'Membangun solusi teknologi custom yang inovatif untuk mendukung efisiensi bisnis': 'Membangun solusi teknologi custom yang inovatif untuk mendukung efisiensi bisnis',
    'Membangun Kemitraan Strategis': 'Membangun Kemitraan Strategis',
    'Menjalin kerjasama dengan vendor dan mitra teknologi terkemuka untuk memberikan solusi terbaik': 'Menjalin kerjasama dengan vendor dan mitra teknologi terkemuka untuk memberikan solusi terbaik',

    // Services Section
    'Layanan Kami': 'Layanan Kami',
    'Solusi teknologi komprehensif untuk transformasi digital bisnis Anda': 'Solusi teknologi komprehensif untuk transformasi digital bisnis Anda',
    'Enterprise Resource Planning': 'Enterprise Resource Planning',
    'Sistem ERP terintegrasi untuk optimasi bisnis dengan implementasi, pengembangan custom, dan dukungan teknis berkelanjutan.': 'Sistem ERP terintegrasi untuk optimasi bisnis dengan implementasi, pengembangan custom, dan dukungan teknis berkelanjutan.',
    'Support & Pemeliharaan': 'Support & Pemeliharaan',
    'Dukungan teknis 24/7, pemeliharaan sistem berkelanjutan, dan monitoring performa untuk memastikan operasional yang optimal.': 'Dukungan teknis 24/7, pemeliharaan sistem berkelanjutan, dan monitoring performa untuk memastikan operasional yang optimal.',
    'Pengembangan Software & Aplikasi': 'Pengembangan Software & Aplikasi',
    'Pengembangan software custom, aplikasi web, dan sistem informasi sesuai kebutuhan bisnis dengan teknologi terdepan.': 'Pengembangan software custom, aplikasi web, dan sistem informasi sesuai kebutuhan bisnis dengan teknologi terdepan.',
    'Konsultasi IT & Solusi': 'Konsultasi IT & Solusi',
    'Konsultasi transformasi digital, perencanaan infrastruktur IT, dan solusi teknologi terdepan untuk mendukung pertumbuhan bisnis.': 'Konsultasi transformasi digital, perencanaan infrastruktur IT, dan solusi teknologi terdepan untuk mendukung pertumbuhan bisnis.',
    'Pengadaan Hardware & Supply': 'Pengadaan Hardware & Supply',
    'Solusi lengkap pengadaan perangkat komputer, server, dan perangkat jaringan berkualitas tinggi dengan garansi resmi.': 'Solusi lengkap pengadaan perangkat komputer, server, dan perangkat jaringan berkualitas tinggi dengan garansi resmi.',

    // Process Section
    'Proses Kerja': 'Proses Kerja',
    'Metodologi kerja yang sistematis dan terstruktur': 'Metodologi kerja yang sistematis dan terstruktur',
    'Analisa Kebutuhan Bisnis': 'Analisa Kebutuhan Bisnis',
    'Menganalisis kebutuhan dan tujuan bisnis untuk menentukan solusi teknologi yang tepat': 'Menganalisis kebutuhan dan tujuan bisnis untuk menentukan solusi teknologi yang tepat',
    'Design Arsitektur Jaringan': 'Design Arsitektur Jaringan',
    'Merancang arsitektur jaringan yang optimal sesuai dengan kebutuhan bisnis': 'Merancang arsitektur jaringan yang optimal sesuai dengan kebutuhan bisnis',
    'Survey Lokasi Implementasi': 'Survey Lokasi Implementasi',
    'Melakukan survey lokasi untuk memastikan implementasi yang tepat dan efisien': 'Melakukan survey lokasi untuk memastikan implementasi yang tepat dan efisien',
    'Instalasi Konfigurasi Optimal': 'Instalasi Konfigurasi Optimal',
    'Melakukan instalasi dan konfigurasi sistem dengan pengaturan yang optimal': 'Melakukan instalasi dan konfigurasi sistem dengan pengaturan yang optimal',
    'Implementasi Sistem Teknologi': 'Implementasi Sistem Teknologi',
    'Mengimplementasikan sistem teknologi sesuai dengan rancangan yang telah dibuat': 'Mengimplementasikan sistem teknologi sesuai dengan rancangan yang telah dibuat',
    'Support Pemeliharaan Berkelanjutan': 'Support Pemeliharaan Berkelanjutan',
    'Memberikan dukungan dan pemeliharaan berkelanjutan untuk memastikan sistem berjalan optimal': 'Memberikan dukungan dan pemeliharaan berkelanjutan untuk memastikan sistem berjalan optimal',

    // Partners Section
    'Mitra Kerjasama & Klien Kami': 'Mitra Kerjasama & Klien Kami',
    'Network Solutions Partner': 'Mitra Solusi Jaringan',
    'Enterprise Networking': 'Jaringan Enterprise',
    'Data Center Solutions': 'Solusi Data Center',
    'Cloud Infrastructure': 'Infrastruktur Cloud',
    'Mitra Teknologi Terkemuka': 'Mitra Teknologi Terkemuka',
    'Berkolaborasi dengan vendor teknologi terdepan untuk memberikan solusi terbaik kepada klien kami.': 'Berkolaborasi dengan vendor teknologi terdepan untuk memberikan solusi terbaik kepada klien kami.',
    'Klien Kami': 'Klien Kami',

    // Contact Section
    'Kontak Kami': 'Kontak Kami',
    'Hubungi kami untuk konsultasi dan solusi teknologi terbaik': 'Hubungi kami untuk konsultasi dan solusi teknologi terbaik',
    'Alamat': 'Alamat',

    // Footer
    '&copy; 2025 PT Transformasi Digital Abadi. All rights reserved.': '&copy; 2025 PT Transformasi Digital Abadi. Semua hak dilindungi.'
  },

  en: {
    // Navigation
    'Beranda': 'Home',
    'Tentang': 'About',
    'Layanan': 'Services',
    'Proses': 'Process',
    'Mitra': 'Partners',
    'Kontak': 'Contact',

    // Hero Section
    'YOUR DIGITAL TRANSFORMATION PARTNER': 'YOUR DIGITAL TRANSFORMATION PARTNER',
    'Perusahaan teknologi informasi yang berkomitmen untuk mendorong transformasi digital di Indonesia. Berdiri dengan visi menjadi mitra terpercaya dalam solusi teknologi terdepan.': 'Information technology company committed to driving digital transformation in Indonesia. Established with a vision to become a trusted partner in leading technology solutions.',
    'Tahun Berdiri': 'Established Year',
    'Nomor SKT': 'SKT Number',
    'Pelajari Lebih Lanjut': 'Learn More',
    'Portfolio': 'Portfolio',
    'Download Portfolio': 'Download Portfolio',

    // Hero Visual Cards
    'Digital Innovation': 'Digital Innovation',
    'Network Solutions': 'Network Solutions',

    // About Section
    'Visi & Misi': 'Vision & Mission',
    'VISI': 'VISION',
    'Menjadi perusahaan teknologi terdepan yang mengakselerasi transformasi digital di Indonesia, memberikan solusi IT yang inovatif dan terpercaya untuk mendukung kesuksesan bisnis di era digital.': 'To become a leading technology company that accelerates digital transformation in Indonesia, providing innovative and trusted IT solutions to support business success in the digital era.',
    'Memberikan Solusi IT Terpadu': 'Provide Integrated IT Solutions',
    'Menyediakan layanan hardware dan software yang berkualitas tinggi dengan dukungan teknis profesional': 'Providing high-quality hardware and software services with professional technical support',
    'Mendorong Transformasi Digital': 'Drive Digital Transformation',
    'Mengimplementasikan teknologi ERP dan sistem informasi terdepan untuk produktivitas optimal': 'Implementing leading ERP technology and information systems for optimal productivity',
    'Mengembangkan Software & Aplikasi': 'Develop Software & Applications',
    'Membangun solusi teknologi custom yang inovatif untuk mendukung efisiensi bisnis': 'Building innovative custom technology solutions to support business efficiency',
    'Membangun Kemitraan Strategis': 'Build Strategic Partnerships',
    'Menjalin kerjasama dengan vendor dan mitra teknologi terkemuka untuk memberikan solusi terbaik': 'Establishing partnerships with leading technology vendors and partners to provide the best solutions',

    // Services Section
    'Layanan Kami': 'Our Services',
    'Solusi teknologi komprehensif untuk transformasi digital bisnis Anda': 'Comprehensive technology solutions for your business digital transformation',
    'Enterprise Resource Planning': 'Enterprise Resource Planning',
    'Sistem ERP terintegrasi untuk optimasi bisnis dengan implementasi, pengembangan custom, dan dukungan teknis berkelanjutan.': 'Integrated ERP system for business optimization with implementation, custom development, and ongoing technical support.',
    'Support & Pemeliharaan': 'Support & Maintenance',
    'Dukungan teknis 24/7, pemeliharaan sistem berkelanjutan, dan monitoring performa untuk memastikan operasional yang optimal.': '24/7 technical support, ongoing system maintenance, and performance monitoring to ensure optimal operations.',
    'Pengembangan Software & Aplikasi': 'Software & Application Development',
    'Pengembangan software custom, aplikasi web, dan sistem informasi sesuai kebutuhan bisnis dengan teknologi terdepan.': 'Custom software development, web applications, and information systems according to business needs with leading technology.',
    'Konsultasi IT & Solusi': 'IT Consultation & Solutions',
    'Konsultasi transformasi digital, perencanaan infrastruktur IT, dan solusi teknologi terdepan untuk mendukung pertumbuhan bisnis.': 'Digital transformation consultation, IT infrastructure planning, and leading technology solutions to support business growth.',
    'Pengadaan Hardware & Supply': 'Hardware Procurement & Supply',
    'Solusi lengkap pengadaan perangkat komputer, server, dan perangkat jaringan berkualitas tinggi dengan garansi resmi.': 'Complete solution for procurement of computers, servers, and high-quality networking equipment with official warranty.',

    // Process Section
    'Proses Kerja': 'Work Process',
    'Metodologi kerja yang sistematis dan terstruktur': 'Systematic and structured work methodology',
    'Analisa Kebutuhan Bisnis': 'Business Needs Analysis',
    'Menganalisis kebutuhan dan tujuan bisnis untuk menentukan solusi teknologi yang tepat': 'Analyzing business needs and objectives to determine the right technology solutions',
    'Design Arsitektur Jaringan': 'Network Architecture Design',
    'Merancang arsitektur jaringan yang optimal sesuai dengan kebutuhan bisnis': 'Designing optimal network architecture according to business needs',
    'Survey Lokasi Implementasi': 'Implementation Location Survey',
    'Melakukan survey lokasi untuk memastikan implementasi yang tepat dan efisien': 'Conducting location surveys to ensure proper and efficient implementation',
    'Instalasi Konfigurasi Optimal': 'Optimal Installation Configuration',
    'Melakukan instalasi dan konfigurasi sistem dengan pengaturan yang optimal': 'Performing system installation and configuration with optimal settings',
    'Implementasi Sistem Teknologi': 'Technology System Implementation',
    'Mengimplementasikan sistem teknologi sesuai dengan rancangan yang telah dibuat': 'Implementing technology systems according to the designed plan',
    'Support Pemeliharaan Berkelanjutan': 'Ongoing Support & Maintenance',
    'Memberikan dukungan dan pemeliharaan berkelanjutan untuk memastikan sistem berjalan optimal': 'Providing ongoing support and maintenance to ensure optimal system operation',

    // Partners Section
    'Mitra Kerjasama & Klien Kami': 'Our Partners & Clients',
    'Network Solutions Partner': 'Network Solutions Partner',
    'Enterprise Networking': 'Enterprise Networking',
    'Data Center Solutions': 'Data Center Solutions',
    'Cloud Infrastructure': 'Cloud Infrastructure',
    'Mitra Teknologi Terkemuka': 'Leading Technology Partners',
    'Berkolaborasi dengan vendor teknologi terdepan untuk memberikan solusi terbaik kepada klien kami.': 'Collaborating with leading technology vendors to provide the best solutions to our clients.',
    'Klien Kami': 'Our Clients',

    // Contact Section
    'Kontak Kami': 'Contact Us',
    'Hubungi kami untuk konsultasi dan solusi teknologi terbaik': 'Contact us for consultation and the best technology solutions',
    'Alamat': 'Address',

    // Footer
    '&copy; 2025 PT Transformasi Digital Abadi. All rights reserved.': '&copy; 2025 PT Transformasi Digital Abadi. All rights reserved.'
  }
};

// Current language
let currentLanguage = 'id';

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function () {

  // Ensure scroll position starts at top
  window.scrollTo(0, 0);

  // Initialize all animations and interactions
  initNavbar();
  initScrollAnimations();
  init3DEffects();
  initSmoothScrolling();
  initLoadingAnimations();
  initLanguageSwitcher();
  initAnimeJS();
  initBouncingShapes();
  initVariedShapes();

});

// Ensure scroll position is at top when page loads
window.addEventListener('load', function () {
  // Force scroll to top
  window.scrollTo(0, 0);

  // Also ensure body scroll position is reset
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0;
});

// Navbar functionality
function initNavbar() {
  const navbar = document.getElementById('mainNav');
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

  // Navbar background on scroll
  window.addEventListener('scroll', function () {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Active nav link highlighting
  navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      navLinks.forEach(l => l.classList.remove('active'));
      this.classList.add('active');
    });
  });

  // Update active nav link on scroll
  window.addEventListener('scroll', function () {
    let current = '';
    const sections = document.querySelectorAll('section[id]');

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 200)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

// Scroll animations
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
      }
    });
  }, observerOptions);

  // Observe elements for animation
  const animateElements = document.querySelectorAll('.service-card, .mission-item, .process-step, .partner-card');
  animateElements.forEach(el => {
    observer.observe(el);
  });
}

// 3D Effects
function init3DEffects() {
  // Parallax effect for hero section
  window.addEventListener('scroll', function () {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.cube');

    parallaxElements.forEach((element, index) => {
      const speed = 0.5 + (index * 0.1);
      element.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
    });
  });

  // Mouse move effect for 3D cards
  const cards = document.querySelectorAll('.service-card, .vision-card, .contact-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', function (e) {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
    });

    card.addEventListener('mouseleave', function () {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    });
  });
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
  const navLinks = document.querySelectorAll('a[href^="#"]');

  navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();

      const targetId = this.getAttribute('href');

      // Skip if href is just "#"
      if (targetId === '#') return;

      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar

        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });
}

// Loading animations
function initLoadingAnimations() {
  // Add loading class to elements
  const loadingElements = document.querySelectorAll('.service-card, .mission-item, .process-step, .partner-card');
  loadingElements.forEach(el => {
    el.classList.add('loading');
  });

  // Trigger loading animation after a short delay
  setTimeout(() => {
    loadingElements.forEach((el, index) => {
      setTimeout(() => {
        el.classList.add('loaded');
      }, index * 100);
    });
  }, 500);
}

// Counter animation for statistics
function animateCounters() {
  const counters = document.querySelectorAll('.stat-number');

  counters.forEach(counter => {
    const targetText = counter.getAttribute('data-target');
    if (!targetText) return;

    const target = parseInt(targetText);
    if (isNaN(target)) return;

    const originalText = counter.textContent;
    const isSKT = originalText.includes('S-');

    // For mobile devices, show final value immediately
    if (window.innerWidth < 800) {
      counter.textContent = originalText;
      return;
    }

    const increment = target / 100;
    let current = 0;

    const updateCounter = () => {
      if (current < target) {
        current += increment;
        const displayValue = Math.ceil(current);
        counter.textContent = isSKT ? `S-${displayValue}` : displayValue;
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = originalText;
      }
    };

    updateCounter();
  });
}

// Trigger counter animation when hero section is visible
const heroObserver = new IntersectionObserver(function (entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounters();
      heroObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroSection = document.querySelector('#home');
if (heroSection) {
  heroObserver.observe(heroSection);
}

// Fallback: Ensure counters show correct values after page load
document.addEventListener('DOMContentLoaded', function () {
  setTimeout(() => {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
      const originalText = counter.textContent;
      if (originalText && !originalText.includes('0') && !originalText.includes('1')) {
        // Counter already has correct value
        return;
      }

      // Force correct value display
      const targetText = counter.getAttribute('data-target');
      if (targetText) {
        counter.textContent = targetText;
      }
    });
  }, 1000);
});

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        animation: slideInUp 0.8s ease forwards;
    }
    
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(50px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .navbar-nav .nav-link.active {
        color: var(--bamboo) !important;
    }
    
    .navbar-nav .nav-link.active::after {
        width: 100%;
    }
    
    .service-card, .mission-item, .process-step, .partner-card {
        transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .floating-card {
        animation: float 6s ease-in-out infinite;
    }
    
    @keyframes float {
        0%, 100% {
            transform: translateY(0px);
        }
        50% {
            transform: translateY(-20px);
        }
    }
`;

document.head.appendChild(style);

// Add hover effects for interactive elements
document.addEventListener('DOMContentLoaded', function () {
  // Add ripple effect to buttons
  const buttons = document.querySelectorAll('.btn');
  buttons.forEach(button => {
    button.addEventListener('click', function (e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      ripple.classList.add('ripple');

      this.appendChild(ripple);

      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });

  // Add ripple CSS
  const rippleStyle = document.createElement('style');
  rippleStyle.textContent = `
        .btn {
            position: relative;
            overflow: hidden;
        }
        
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
  document.head.appendChild(rippleStyle);
});

// Language switcher functionality
function initLanguageSwitcher() {
  const languageLinks = document.querySelectorAll('[data-lang]');
  const currentLangElement = document.querySelector('.current-lang');
  const dropdownToggle = document.querySelector('#languageDropdown');
  const languageMenu = document.querySelector('#languageMenu');

  console.log('Language switcher initialized');
  console.log('Language links found:', languageLinks.length);
  console.log('Dropdown toggle found:', !!dropdownToggle);
  console.log('Language menu found:', !!languageMenu);

  // Manual dropdown toggle
  if (dropdownToggle && languageMenu) {
    dropdownToggle.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();

      const isVisible = languageMenu.style.display === 'block';
      languageMenu.style.display = isVisible ? 'none' : 'block';
      console.log('Dropdown toggled:', !isVisible);
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', function (e) {
      if (!dropdownToggle.contains(e.target) && !languageMenu.contains(e.target)) {
        languageMenu.style.display = 'none';
      }
    });
  }

  languageLinks.forEach((link, index) => {
    console.log(`Setting up link ${index}:`, link.textContent, link.getAttribute('data-lang'));

    link.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();

      const newLang = this.getAttribute('data-lang');
      console.log('Language clicked:', newLang, 'Current:', currentLanguage);

      if (newLang !== currentLanguage) {
        currentLanguage = newLang;
        updateLanguage(newLang);
        if (currentLangElement) {
          currentLangElement.textContent = newLang.toUpperCase();
        }

        // Save language preference
        localStorage.setItem('preferredLanguage', newLang);
        console.log('Language saved to localStorage:', newLang);
      }

      // Close dropdown after selection
      if (languageMenu) {
        languageMenu.style.display = 'none';
      }
    });
  });

  // Load saved language preference
  const savedLang = localStorage.getItem('preferredLanguage');
  console.log('Saved language from localStorage:', savedLang);

  if (savedLang && savedLang !== currentLanguage) {
    currentLanguage = savedLang;
    updateLanguage(savedLang);
    if (currentLangElement) {
      currentLangElement.textContent = savedLang.toUpperCase();
    }
  }
}

// Update language function
function updateLanguage(lang) {
  const elements = document.querySelectorAll('[data-en][data-id]');

  elements.forEach(element => {
    const currentText = element.textContent.trim().replace(/\s+/g, ' ');
    let translation = null;

    // Try to find translation by current text (normalized)
    if (translations[lang][currentText]) {
      translation = translations[lang][currentText];
    } else {
      // Try to find translation by data attribute
      const dataKey = element.getAttribute(`data-${lang}`);
      if (dataKey && translations[lang][dataKey]) {
        translation = translations[lang][dataKey];
      } else {
        // Try to find translation by matching partial text
        for (const [key, value] of Object.entries(translations[lang])) {
          if (currentText.includes(key) || key.includes(currentText)) {
            translation = value;
            break;
          }
        }
      }
    }

    if (translation) {
      element.textContent = translation;

      // Re-trigger typing effect for hero title
      if (element.classList.contains('typing-text')) {
        element.style.animation = 'none';
        element.offsetHeight; // Trigger reflow
        element.style.animation = 'typing 1.5s steps(40, end)';
      }
    } else {
      console.log('No translation found for:', currentText);
    }
  });

  // Update page title
  const title = document.querySelector('title');
  if (title) {
    if (lang === 'en') {
      title.textContent = 'PT Transformasi Digital Abadi - Your Digital Transformation Partner';
    } else {
      title.textContent = 'PT Transformasi Digital Abadi - Mitra Transformasi Digital Anda';
    }
  }

  // Update HTML lang attribute
  document.documentElement.lang = lang;

  // Debug log
  console.log(`Language changed to: ${lang}`);
  console.log(`Elements found: ${elements.length}`);
}

// Performance optimization: Throttle scroll events
function throttle(func, limit) {
  let inThrottle;
  return function () {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  }
}

// Apply throttling to scroll events
window.addEventListener('scroll', throttle(function () {
  // Scroll-based animations can be added here
}, 16)); // ~60fps

// Anime.js Animation Functions
function initAnimeJS() {
  // Check if anime.js is loaded
  if (typeof anime === 'undefined') {
    console.warn('Anime.js not loaded');
    return;
  }

  // Check if screen width is below 800px - stop Anime.js animation
  if (window.innerWidth < 800) {
    return;
  }

  // Random number generator function
  function random(min, max) {
    return Math.random() * (max - min) + min;
  }

  // Animate shapes with random movements
  function animateShapes() {
    // Original animation as requested
    anime({
      targets: '.shape',
      x: function () { return random(-100, 100); },
      y: function () { return random(-100, 100); },
      rotate: function () { return random(-180, 180); },
      duration: function () { return random(500, 1000); },
      composition: 'blend',
      easing: 'easeInOutQuad',
      direction: 'alternate',
      loop: true,
      delay: anime.stagger(200)
    });
  }

  // Start shape animations
  animateShapes();

  // Alternative animation function (exactly as requested)
  function animateShapesOriginal() {
    anime('.shape', {
      x: random(-100, 100),
      y: random(-100, 100),
      rotate: random(-180, 180),
      duration: random(500, 1000),
      composition: 'blend',
    });
  }

  // You can call this function for the exact animation you requested
  // animateShapesOriginal();

  // Re-trigger animations periodically for variety
  setInterval(() => {
    anime({
      targets: '.shape',
      scale: function () { return random(0.8, 1.2); },
      opacity: function () { return random(0.4, 0.8); },
      duration: 2000,
      easing: 'easeInOutQuad'
    });
  }, 5000);

  // Add hover effects for shapes
  const shapes = document.querySelectorAll('.shape');
  shapes.forEach(shape => {
    shape.addEventListener('mouseenter', function () {
      anime({
        targets: this,
        scale: 1.2,
        opacity: 1,
        duration: 300,
        easing: 'easeOutQuad'
      });
    });

    shape.addEventListener('mouseleave', function () {
      anime({
        targets: this,
        scale: 1,
        opacity: 0.6,
        duration: 300,
        easing: 'easeOutQuad'
      });
    });
  });

  console.log('Anime.js animations initialized');

  // Handle window resize for Anime.js animations
  let animeJSRunning = true;
  window.addEventListener('resize', () => {
    if (window.innerWidth < 800 && animeJSRunning) {
      // Stop Anime.js animations on small screens
      animeJSRunning = false;
      const shapes = document.querySelectorAll('.shape');
      shapes.forEach(shape => {
        anime.remove(shape);
      });
    } else if (window.innerWidth >= 800 && !animeJSRunning) {
      // Restart Anime.js animations on larger screens
      animeJSRunning = true;
      animateShapes();
    }
  });
}

// Bouncing Shapes Animation
function initBouncingShapes() {
  // Check if anime.js is loaded
  if (typeof anime === 'undefined') {
    console.warn('Anime.js not loaded for bouncing shapes');
    return;
  }

  const container = document.querySelector('.bouncing-shapes-container');
  if (!container) {
    console.warn('Bouncing shapes container not found');
    return;
  }

  const shapes = document.querySelectorAll('.bouncing-shape');
  const containerRect = container.getBoundingClientRect();

  // Get container dimensions
  const containerWidth = container.offsetWidth;
  const containerHeight = container.offsetHeight;

  // Store velocities and positions for each shape
  const shapeData = [];

  shapes.forEach((shape, index) => {
    const size = parseInt(getComputedStyle(shape).width);
    const maxX = containerWidth - size;
    const maxY = containerHeight - size;

    // Random initial position
    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    // Random velocity
    const vx = (Math.random() - 0.5) * 4 + 2; // 2-6 px/frame
    const vy = (Math.random() - 0.5) * 4 + 2;

    shapeData.push({
      element: shape,
      x: x,
      y: y,
      vx: vx,
      vy: vy,
      size: size,
      maxX: maxX,
      maxY: maxY
    });

    // Set initial position
    shape.style.left = x + 'px';
    shape.style.top = y + 'px';
  });

  // Animation loop
  function animateBouncingShapes() {
    shapeData.forEach((data, index) => {
      // Update position
      data.x += data.vx;
      data.y += data.vy;

      // Bounce off walls
      if (data.x <= 0 || data.x >= data.maxX) {
        data.vx = -data.vx;
        data.x = Math.max(0, Math.min(data.maxX, data.x));

        // Change size on bounce
        const newSize = Math.random() * 20 + 15; // 15-35px
        data.element.style.width = newSize + 'px';
        data.element.style.height = newSize + 'px';

        // Add bounce effect
        anime({
          targets: data.element,
          scale: [1, 1.2, 1],
          duration: 300,
          easing: 'easeOutElastic(1, 0.5)'
        });
      }

      if (data.y <= 0 || data.y >= data.maxY) {
        data.vy = -data.vy;
        data.y = Math.max(0, Math.min(data.maxY, data.y));

        // Change size on bounce
        const newSize = Math.random() * 20 + 15; // 15-35px
        data.element.style.width = newSize + 'px';
        data.element.style.height = newSize + 'px';

        // Add bounce effect
        anime({
          targets: data.element,
          scale: [1, 1.2, 1],
          duration: 300,
          easing: 'easeOutElastic(1, 0.5)'
        });
      }

      // Apply position
      data.element.style.left = data.x + 'px';
      data.element.style.top = data.y + 'px';

      // Add rotation
      data.element.style.transform = `rotate(${data.x * 0.5}deg)`;
    });

    requestAnimationFrame(animateBouncingShapes);
  }

  // Start animation
  animateBouncingShapes();

  // Add collision detection between shapes
  function checkCollisions() {
    for (let i = 0; i < shapeData.length; i++) {
      for (let j = i + 1; j < shapeData.length; j++) {
        const shape1 = shapeData[i];
        const shape2 = shapeData[j];

        const dx = shape1.x - shape2.x;
        const dy = shape1.y - shape2.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const minDistance = (shape1.size + shape2.size) / 2;

        if (distance < minDistance) {
          // Collision detected - reverse velocities
          const angle = Math.atan2(dy, dx);
          const speed1 = Math.sqrt(shape1.vx * shape1.vx + shape1.vy * shape1.vy);
          const speed2 = Math.sqrt(shape2.vx * shape2.vx + shape2.vy * shape2.vy);

          shape1.vx = Math.cos(angle) * speed2;
          shape1.vy = Math.sin(angle) * speed2;
          shape2.vx = -Math.cos(angle) * speed1;
          shape2.vy = -Math.sin(angle) * speed1;

          // Add collision effect
          anime({
            targets: [shape1.element, shape2.element],
            scale: [1, 1.3, 1],
            duration: 200,
            easing: 'easeOutQuad'
          });
        }
      }
    }
  }

  // Check collisions every frame
  setInterval(checkCollisions, 16); // ~60fps

  console.log('Bouncing shapes animation initialized');
}

// Varied Shapes Animation
function initVariedShapes() {
  // Check if anime.js is loaded
  if (typeof anime === 'undefined') {
    return;
  }

  const container = document.querySelector('.shapes-background-section');
  if (!container) {
    return;
  }

  // Check if screen width is below 800px
  if (window.innerWidth < 800) {
    return;
  }

  const shapes = document.querySelectorAll('.varied-shape');

  const containerWidth = container.offsetWidth;
  const containerHeight = container.offsetHeight;

  // Store data for each shape
  const shapeData = [];

  shapes.forEach((shape, index) => {
    // Get shape dimensions based on type
    let size = 0;
    if (shape.classList.contains('shape-triangle-1')) {
      size = 40; // Triangle width
    } else if (shape.classList.contains('shape-triangle-2')) {
      size = 30; // Triangle width
    } else if (shape.classList.contains('shape-triangle-3')) {
      size = 24; // Triangle width
    } else if (shape.classList.contains('shape-diamond-1') || shape.classList.contains('shape-diamond-2')) {
      size = parseInt(getComputedStyle(shape).width) * 1.4; // Diamond needs more space due to rotation
    } else {
      size = parseInt(getComputedStyle(shape).width);
    }

    const maxX = containerWidth - size;
    const maxY = containerHeight - size;

    // Random initial position
    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    // Random velocity (much slower for varied shapes)
    const vx = (Math.random() - 0.5) * 1.5 + 0.5; // 0.5-2 px/frame
    const vy = (Math.random() - 0.5) * 1.5 + 0.5; // 0.5-2 px/frame

    shapeData.push({
      element: shape,
      x: x,
      y: y,
      vx: vx,
      vy: vy,
      size: size,
      originalSize: size, // Store original size
      maxX: maxX,
      maxY: maxY,
      rotation: 0,
      rotationSpeed: (Math.random() - 0.5) * 1.5, // Slower random rotation speed
      scale: 1, // Current scale factor
      maxScale: 2, // Maximum scale factor
      growthFactor: 1.2, // Growth factor per collision
      shrinkFactor: 1.2, // Shrink factor
      collisionCount: 0, // Track collision count
      lastCollisionTime: 0 // Track last collision time
    });

    // Set initial position
    shape.style.left = x + 'px';
    shape.style.top = y + 'px';
  });

  // Animation loop
  function animateVariedShapes() {
    shapeData.forEach((data, index) => {
      // Update position
      data.x += data.vx;
      data.y += data.vy;

      // Bounce off walls
      if (data.x <= 0 || data.x >= data.maxX) {
        data.vx = -data.vx;
        data.x = Math.max(0, Math.min(data.maxX, data.x));
      }

      if (data.y <= 0 || data.y >= data.maxY) {
        data.vy = -data.vy;
        data.y = Math.max(0, Math.min(data.maxY, data.y));
      }

      // Update rotation
      data.rotation += data.rotationSpeed;

      // Apply position, rotation, and scale
      data.element.style.left = data.x + 'px';
      data.element.style.top = data.y + 'px';
      data.element.style.transform = `rotate(${data.rotation}deg) scale(${data.scale})`;
    });

    requestAnimationFrame(animateVariedShapes);
  }

  // Start animation
  animateVariedShapes();

  // Add collision detection
  function checkVariedCollisions() {
    for (let i = 0; i < shapeData.length; i++) {
      for (let j = i + 1; j < shapeData.length; j++) {
        const shape1 = shapeData[i];
        const shape2 = shapeData[j];

        const dx = shape1.x - shape2.x;
        const dy = shape1.y - shape2.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const minDistance = (shape1.size + shape2.size) / 2;

        if (distance < minDistance) {
          const currentTime = Date.now();

          // Check if enough time has passed since last collision (prevent multiple collisions)
          if (currentTime - shape1.lastCollisionTime > 500 && currentTime - shape2.lastCollisionTime > 500) {
            // Collision detected - reverse velocities
            const angle = Math.atan2(dy, dx);
            const speed1 = Math.sqrt(shape1.vx * shape1.vx + shape1.vy * shape1.vy);
            const speed2 = Math.sqrt(shape2.vx * shape2.vx + shape2.vy * shape2.vy);

            shape1.vx = Math.cos(angle) * speed2;
            shape1.vy = Math.sin(angle) * speed2;
            shape2.vx = -Math.cos(angle) * speed1;
            shape2.vy = -Math.sin(angle) * speed1;

            // Update collision timestamps
            shape1.lastCollisionTime = currentTime;
            shape2.lastCollisionTime = currentTime;

            // Handle growth for shape1
            if (shape1.scale < shape1.maxScale) {
              shape1.scale = Math.min(shape1.maxScale, shape1.scale * shape1.growthFactor);
              shape1.collisionCount++;
            }

            // Handle growth for shape2
            if (shape2.scale < shape2.maxScale) {
              shape2.scale = Math.min(shape2.maxScale, shape2.scale * shape2.growthFactor);
              shape2.collisionCount++;
            }

            // Apply scale changes
            shape1.element.style.transform = `rotate(${shape1.rotation}deg) scale(${shape1.scale})`;
            shape2.element.style.transform = `rotate(${shape2.rotation}deg) scale(${shape2.scale})`;
          }
        }
      }
    }
  }

  // Check collisions every frame
  setInterval(checkVariedCollisions, 16); // ~60fps

  // Auto-shrink system for shapes that reached max scale
  setInterval(() => {
    shapeData.forEach((data) => {
      if (data.scale >= data.maxScale && data.collisionCount > 0) {
        // Start shrinking process
        data.scale = Math.max(1, data.scale / data.shrinkFactor);
        data.collisionCount = Math.max(0, data.collisionCount - 1);

        // Apply scale change
        data.element.style.transform = `rotate(${data.rotation}deg) scale(${data.scale})`;
      }
    });
  }, 2000); // Check every 2 seconds

  // Handle window resize
  let animationRunning = true;

  window.addEventListener('resize', () => {
    if (window.innerWidth < 800 && animationRunning) {
      // Stop animation on small screens
      animationRunning = false;
      container.style.display = 'none';
    } else if (window.innerWidth >= 800 && !animationRunning) {
      // Resume animation on large screens
      animationRunning = true;
      container.style.display = 'block';
    }
  });
}