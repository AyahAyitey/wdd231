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

async function loadFeatured() {
  var container = document.querySelector('#featured-dishes');
  try {
    var response = await fetch('./data/dishes.json');
    if (!response.ok) throw new Error('Could not load dishes: ' + response.status);
    var dishes = await response.json();
    var featured = dishes.filter(function (dish) { return dish.featured; }).slice(0, 3);
    container.innerHTML = featured.map(function (dish) {
      return '<article class="dish-card">' +
        '<img src="' + dish.image + '" alt="' + (dish.imageAlt || dish.name + ' from Ghana') + '" width="480" height="360" loading="lazy">' +
        '<div class="dish-card-body">' +
        '<p class="type">' + dish.type + '</p>' +
        '<h3>' + dish.name + '</h3>' +
        '<p>' + dish.description + '</p>' +
        '<p><strong>Typical cost:</strong> ' + dish.cost + '</p>' +
        '</div></article>';
    }).join('');
  } catch (error) {
    container.innerHTML = '<p>We could not load featured dishes. Please refresh the page.</p>';
    console.error(error);
  }
}

loadFeatured();
