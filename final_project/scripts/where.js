function initNavigation() {
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.querySelector('#primary-nav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', function () {
    var open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('open', !open);
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth >= 768) {
      toggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('open');
    }
  });
}

function setCopyright() {
  var year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();
}

function initVideoLink() {
  var videoLink = document.querySelector('a[data-video]');
  if (videoLink) {
    videoLink.addEventListener('click', function (e) {
      e.preventDefault();
      window.open('https://www.youtube.com/watch?v=YfUZD36PjI4', '_blank', 'width=' + screen.width + ',height=' + screen.height + ',top=0,left=0,toolbar=0,menubar=0,scrollbars=0');
    });
  }
}

initNavigation();
setCopyright();
initVideoLink();
