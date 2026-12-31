const fs = require('fs');
const path = require('path');

const data = JSON.parse(fs.readFileSync('blog_data.json', 'utf8'));

const nav = `<header class="site-header">
  <div class="nav-wrapper">
    <a href="../index.html" class="site-logo">
      <span>Wellness with Ayurveda &amp; Yoga</span>
    </a>
    <nav class="main-nav" aria-label="Main navigation">
      <ul style="display:flex;list-style:none;align-items:center;gap:4px">
        <li class="nav-item"><a class="nav-link" href="../index.html">Home</a></li>
        <li class="nav-item"><a class="nav-link" href="../about-us.html">About Us</a></li>
        <li class="nav-item"><a class="nav-link" href="../services.html">Services</a></li>
        <li class="nav-item">
          <a class="nav-link has-dropdown" href="#">Consents</a>
          <ul class="dropdown-menu">
            <li><a href="../ayurveda-consultation.html">Ayurveda Consultation</a></li>
            <li><a href="../yoga-session.html">Yoga Session</a></li>
          </ul>
        </li>
        <li class="nav-item"><a class="nav-link" href="../contact-us.html">Contact Us</a></li>
        <li class="nav-item"><a class="nav-link active" href="../blog.html">Blog</a></li>
        <li class="nav-item"><a class="nav-link" href="../client-experiences.html">Client Experiences</a></li>
      </ul>
    </nav>
    <button class="hamburger" aria-label="Open menu" onclick="openMobileNav()">
      <span></span><span></span><span></span>
    </button>
  </div>
</header>

<div class="nav-overlay" id="navOverlay" onclick="closeMobileNav()"></div>
<nav class="mobile-nav" id="mobileNav" aria-label="Mobile navigation">
  <div class="mobile-nav-close"><button onclick="closeMobileNav()" aria-label="Close menu">&#x2715;</button></div>
  <a href="../index.html">Home</a>
  <a href="../about-us.html">About Us</a>
  <a href="../services.html">Services</a>
  <span style="display:block;padding:14px 0;color:rgba(231,228,217,0.6);font-family:'Source Sans Pro',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;border-bottom:1px solid rgba(255,255,255,0.08)">Consents</span>
  <div class="mobile-subnav">
    <a href="../ayurveda-consultation.html">Ayurveda Consultation</a>
    <a href="../yoga-session.html">Yoga Session</a>
  </div>
  <a href="../contact-us.html">Contact Us</a>
  <a href="../blog.html">Blog</a>
  <a href="../client-experiences.html">Client Experiences</a>
</nav>`;

const footer = `<footer class="site-footer">
  <div class="footer-grid">
    <div class="footer-brand">
      <div class="site-name">Wellness with Ayurveda &amp; Yoga</div>
      <p>Dedicated to your holistic wellness through the ancient wisdom of Ayurveda and the precision of Iyengar Yoga.</p>
      <div class="disclaimer" style="margin-top:20px">
        <p><strong style="color:rgba(231,228,217,0.75)">Disclaimer:</strong> The information on this site is for educational purposes only and is not intended as medical advice.</p>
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
      </ul>
    </div>
    <div class="footer-col">
      <h4>Contact</h4>
      <div class="footer-contact-item">
        <span>&#x2022;</span>
        <a href="mailto:drrajeshkanwar@ayurvedascienceoflife.com">drrajeshkanwar@ayurvedascienceoflife.com</a>
      </div>
      <div class="footer-contact-item">
        <span>&#x2022;</span>
        <a href="tel:14806760675">1 (480) 676 0675</a>
      </div>
    </div>
  </div>
  <div class="footer-bottom">
    <p>&copy; 2026 Wellness with Ayurveda &amp; Yoga. All rights reserved.</p>
  </div>
</footer>`;

const jsBlock = `<script>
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
</` + `script>`;

if (!fs.existsSync('blog')) fs.mkdirSync('blog');

data.forEach(post => {
  const dateStr = post.date
    ? new Date(post.date).toLocaleDateString('en-US', {year:'numeric', month:'long', day:'numeric'})
    : '';

  const cats = post.categories && post.categories.length
    ? '<div class="post-categories">' + post.categories.map(c => '<span class="cat-tag">' + c + '</span>').join('') + '</div>'
    : '';

  const heroImg = post.imageUrl
    ? '<div class="post-hero-image"><img src="https:' + post.imageUrl + '" alt="" onerror="this.parentElement.style.display=\'none\'"></div>'
    : '';

  const cleanTitle = post.title.replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').trim();
  const descText = post.excerpt.substring(0, 160).replace(/"/g, '').replace(/'/g, '');

  const html = `<!DOCTYPE html>
<html lang="en-US">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1"/>
  <title>${cleanTitle} | Wellness with Ayurveda &amp; Yoga</title>
  <meta name="description" content="${descText}"/>
  <meta property="og:title" content="${cleanTitle}"/>
  <meta property="og:type" content="article"/>
  <link rel="stylesheet" href="../styles.css"/>
</head>
<body>

${nav}

<section class="page-hero page-hero-sm">
  <div class="container">
    <div class="breadcrumb"><a href="../blog.html">Blog</a> &rsaquo; Article</div>
    <h1>${post.title}</h1>
  </div>
</section>

<article class="post-article">
  <div class="container">
    <div class="post-meta">
      <time datetime="${post.date || ''}">${dateStr}</time>
      ${cats}
    </div>
    ${heroImg}
    <div class="post-content">
      ${post.htmlContent}
    </div>
    <div class="post-nav">
      <a href="../blog.html" class="btn btn-outline">&larr; Back to Blog</a>
      <a href="../contact-us.html" class="btn btn-primary">Book a Consultation</a>
    </div>
  </div>
</article>

${footer}

${jsBlock}
</body>
</html>`;

  const filename = path.join('blog', post.slug + '.html');
  fs.writeFileSync(filename, html, 'utf8');
  console.log('Created: ' + filename);
});

console.log('\nDone! Created ' + data.length + ' blog post files.');
