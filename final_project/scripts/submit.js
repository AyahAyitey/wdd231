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

function escapeHtml(value) {
  var element = document.createElement('span');
  element.textContent = value;
  return element.innerHTML;
}

initNavigation();
setCopyright();
initVideoLink();

var params = new URLSearchParams(window.location.search);
var labels = {
  name: 'Your name',
  email: 'Email address',
  vendor: 'Vendor name',
  neighborhood: 'Neighborhood',
  specialty: 'What to order',
  consent: 'Confirmation'
};
var displayValue = {
  consent: function (v) { return v === 'yes' ? 'Confirmed' : escapeHtml(v); }
};
var container = document.querySelector('#submission-details');
var allowedFields = ['name', 'email', 'vendor', 'neighborhood', 'specialty', 'consent'];
container.innerHTML = allowedFields
  .filter(function (key) { return params.has(key); })
  .map(function (key) {
    var raw = params.get(key) || '';
    var display = displayValue[key] ? displayValue[key](raw) : escapeHtml(raw);
    return '<dt>' + labels[key] + '</dt><dd>' + display + '</dd>';
  })
  .join('');
