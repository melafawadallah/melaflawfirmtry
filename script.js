const logoLink = document.querySelector('.logo-link');

const revealItems = document.querySelectorAll('.reveal-item');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealItems.forEach(function (item) {
    revealObserver.observe(item);
  });
} else {
  revealItems.forEach(function (item) {
    item.classList.add('is-visible');
  });
}

const aboutIntro = document.querySelector('.about-page .about-intro');
const aboutPillars = document.querySelectorAll(
  '.about-page .about-pillars > h2, .about-page .about-pillars > .underline-dots, .about-page .about-pillar'
);

function revealAboutPillars() {
  aboutPillars.forEach(function (item) {
    item.classList.add('is-visible');
  });
}

function revealAboutPage() {
  if (!aboutIntro) {
    return;
  }

  aboutIntro.classList.add('is-visible');
  window.setTimeout(revealAboutPillars, 750);
}

if (aboutIntro && 'IntersectionObserver' in window) {
  const aboutObserver = new IntersectionObserver(function (entries, observer) {
    if (entries.some(function (entry) { return entry.isIntersecting; })) {
      revealAboutPage();
      observer.disconnect();
    }
  }, { threshold: 0.15 });

  aboutObserver.observe(aboutIntro);
} else if (aboutIntro) {
  revealAboutPage();
}

document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  link.addEventListener('click', function (event) {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

if (logoLink && (window.location.pathname.endsWith('/index.html') || window.location.pathname.endsWith('/'))) {
  logoLink.addEventListener('click', function (event) {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const name = document.getElementById('clientName').value.trim();
    const message = document.getElementById('clientMessage').value.trim();
    const whatsappNumber = '966530509622';

    const whatsappText = encodeURIComponent(
      `مرحباً، أرغب بحجز استشارة قانونية.\n*الاسم:* ${name}\n*موضوع الاستشارة:* ${message}`
    );
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappText}`;
    window.open(whatsappUrl, '_blank');

    const emailSubject = encodeURIComponent('استشارة قانونية جديدة');
    const emailBody = encodeURIComponent(
      `الاسم: ${name}\nموضوع الاستشارة: ${message}`
    );
    const mailtoUrl = `mailto:melaflawfirm@outlook.com?subject=${emailSubject}&body=${emailBody}`;
    window.location.href = mailtoUrl;

    contactForm.reset();
  });
}
