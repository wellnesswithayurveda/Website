// Shared nav and footer template
const SITE = {
  name: 'Wellness with Ayurveda & Yoga',
  logo: 'https://img1.wsimg.com/isteam/ip/static/pwa-app/logo-default.png',
  email: 'drrajeshkanwar@ayurvedascienceoflife.com',
  phone: '1 (480) 676 0675',
  hours: '10AM – 7PM',
};

function renderNav(activePage = '') {
  const links = [
    { href: '../index.html', label: 'Home', key: 'home' },
    { href: '../about-us.html', label: 'About Us', key: 'about' },
    { href: '../services.html', label: 'Services', key: 'services' },
    {
      label: 'Consents',
      key: 'consents',
      dropdown: [
        { href: '../ayurveda-consultation.html', label: 'Ayurveda Consultation' },
        { href: '../yoga-session.html', label: 'Yoga Session' },
      ]
    },
    { href: '../contact-us.html', label: 'Contact Us', key: 'contact' },
    { href: '../blog.html', label: 'Blog', key: 'blog' },
    { href: '../client-experiences.html', label: 'Client Experiences', key: 'experiences' },
  ];

  const linksHtml = links.map(l => {
    if (l.dropdown) {
      const isActive = l.dropdown.some(d => activePage === d.href.replace('../', ''));
      return `<li class="nav-item">
        <a class="nav-link has-dropdown${isActive ? ' active' : ''}" href="#">${l.label}</a>
        <ul class="dropdown-menu">
          ${l.dropdown.map(d => `<li><a href="${d.href}">${d.label}</a></li>`).join('\n')}
        </ul>
      </li>`;
    }
    const isActive = activePage === l.href.replace('../', '');
    return `<li class="nav-item"><a class="nav-link${isActive ? ' active' : ''}" href="${l.href}">${l.label}</a></li>`;
  }).join('\n');

  const mobileLinks = links.map(l => {
    if (l.dropdown) {
      return `<div>
        <span style="display:block;padding:14px 0;color:rgba(231,228,217,0.6);font-family:'Source Sans Pro',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;border-bottom:1px solid rgba(255,255,255,0.08)">${l.label}</span>
        <div class="mobile-subnav">
          ${l.dropdown.map(d => `<a href="${d.href}">${d.label}</a>`).join('\n')}
        </div>
      </div>`;
    }
    return `<a href="${l.href}">${l.label}</a>`;
  }).join('\n');

  return `
<header class="site-header">
  <div class="nav-wrapper">
    <a href="../index.html" class="site-logo">
      <img class="logo-img" src="${SITE.logo}" alt="${SITE.name}">
      <span>${SITE.name}</span>
    </a>
    <nav class="main-nav" aria-label="Main navigation">
      <ul style="display:flex;list-style:none;align-items:center;gap:4px">
        ${linksHtml}
      </ul>
    </nav>
    <button class="hamburger" aria-label="Open menu" onclick="openMobileNav()">
      <span></span><span></span><span></span>
    </button>
  </div>
</header>

<div class="nav-overlay" id="navOverlay" onclick="closeMobileNav()"></div>
<nav class="mobile-nav" id="mobileNav" aria-label="Mobile navigation">
  <div class="mobile-nav-close"><button onclick="closeMobileNav()" aria-label="Close menu">✕</button></div>
  ${mobileLinks}
</nav>

<script>
function openMobileNav() {
  document.getElementById('mobileNav').classList.add('open');
  document.getElementById('navOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeMobileNav() {
  document.getElementById('mobileNav').classList.remove('open');
  document.getElementById('navOverlay').classList.remove('open');
  document.body.style.overflow = '';
}
</script>
`;
}

function renderFooter() {
  return `
<footer class="site-footer">
  <div class="footer-grid">
    <div class="footer-brand">
      <div class="site-name">${SITE.name}</div>
      <p>Dedicated to your holistic wellness through the ancient wisdom of Ayurveda and the precision of Iyengar Yoga.</p>
      <div class="disclaimer" style="margin-top:20px">
        <p><strong style="color:rgba(231,228,217,0.75)">Disclaimer:</strong> The information provided on this website is for educational purposes only and is not intended as medical advice. Always consult your physician before beginning any wellness program.</p>
      </div>
    </div>
    <div class="footer-col">
      <h4>Quick Links</h4>
      <ul>
        <li><a href="../index.html">Home</a></li>
        <li><a href="../about-us.html">About Us</a></li>
        <li><a href="../services.html">Services</a></li>
        <li><a href="../blog.html">Blog</a></li>
        <li><a href="../contact-us.html">Contact Us</a></li>
        <li><a href="../client-experiences.html">Client Experiences</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Contact</h4>
      <div class="footer-contact-item">
        <span>✉</span>
        <a href="mailto:${SITE.email}">${SITE.email}</a>
      </div>
      <div class="footer-contact-item">
        <span>📞</span>
        <a href="tel:14806760675">${SITE.phone}</a>
      </div>
      <div class="footer-contact-item">
        <span>🕐</span>
        <span>Available ${SITE.hours}</span>
      </div>
    </div>
  </div>
  <div class="footer-bottom">
    <p>© ${new Date().getFullYear()} ${SITE.name}. All rights reserved.</p>
    <p>Call / Text: <a href="tel:14806760675">${SITE.phone}</a></p>
  </div>
</footer>
`;
}
