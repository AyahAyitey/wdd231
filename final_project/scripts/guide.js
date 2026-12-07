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

var grid = document.querySelector('#dish-grid');
var filter = document.querySelector('#category-filter');
var savedOnlyButton = document.querySelector('#saved-only');
var savedCount = document.querySelector('#saved-count');
var resultCount = document.querySelector('#result-count');
var dialog = document.querySelector('#dish-dialog');
var dialogContent = document.querySelector('#dialog-content');
var closeButton = document.querySelector('.dialog-close');
var dishes = [];
var savedIds = [];
try {
  var savedValue = JSON.parse(localStorage.getItem('savedDishes') || '[]');
  savedIds = Array.isArray(savedValue) ? savedValue : [];
} catch (error) {
  console.warn('Saved dishes could not be restored.', error);
  localStorage.removeItem('savedDishes');
}
var showSavedOnly = false;

function updateSavedCount() {
  savedCount.textContent = savedIds.length;
  savedOnlyButton.setAttribute('aria-pressed', String(showSavedOnly));
}

function renderDishes() {
  var selected = filter.value;
  var visible = dishes.filter(function (dish) { return selected === 'all' || dish.type === selected; });
  if (showSavedOnly) visible = visible.filter(function (dish) { return savedIds.includes(dish.id); });
  resultCount.textContent = visible.length + ' dish' + (visible.length === 1 ? '' : 'es') + ' shown';
  grid.innerHTML = visible.map(function (dish) {
    return '<article class="dish-card">' +
      '<img src="' + dish.image + '" alt="' + (dish.imageAlt || dish.name + ' street food') + '" width="480" height="360" loading="lazy">' +
      '<div class="dish-card-body">' +
      '<p class="type">' + dish.type + '</p>' +
      '<h3>' + dish.name + '</h3>' +
      '<p>' + dish.description + '</p>' +
      '<p><strong>' + dish.cost + '</strong></p>' +
      '<div class="card-actions">' +
      '<button class="details-button" type="button" data-id="' + dish.id + '">View details</button>' +
      '<button class="save-button" type="button" data-save="' + dish.id + '" aria-pressed="' + savedIds.includes(dish.id) + '">' + (savedIds.includes(dish.id) ? 'Saved' : 'Save') + '</button>' +
      '</div></div></article>';
  }).join('');
  if (visible.length === 0) grid.innerHTML = '<p>No dishes match this view.</p>';
  updateSavedCount();
}

async function loadDishes() {
  try {
    var response = await fetch('./data/dishes.json');
    if (!response.ok) throw new Error('Could not load dishes: ' + response.status);
    dishes = await response.json();
    renderDishes();
  } catch (error) {
    grid.innerHTML = '<p>We could not load the food guide. Please refresh the page.</p>';
    console.error(error);
  }
}

filter.addEventListener('change', renderDishes);
savedOnlyButton.addEventListener('click', function () {
  showSavedOnly = !showSavedOnly;
  renderDishes();
});

grid.addEventListener('click', function (event) {
  var saveButton = event.target.closest('[data-save]');
  var detailsButton = event.target.closest('[data-id]');
  if (saveButton) {
    var id = saveButton.dataset.save;
    savedIds = savedIds.includes(id) ? savedIds.filter(function (item) { return item !== id; }) : savedIds.concat([id]);
    localStorage.setItem('savedDishes', JSON.stringify(savedIds));
    renderDishes();
  }
  if (detailsButton) {
    var dish = dishes.find(function (item) { return item.id === detailsButton.dataset.id; });
    dialogContent.innerHTML =
      '<img src="' + dish.image + '" alt="' + (dish.imageAlt || dish.name + ' street food') + '" width="680" height="420">' +
      '<div class="dialog-body">' +
      '<p class="type">' + dish.type + '</p>' +
      '<h2 id="dialog-title">' + dish.name + '</h2>' +
      '<p>' + dish.description + '</p>' +
      '<p><strong>Typical cost:</strong> ' + dish.cost + '</p>' +
      '<h3>Ingredients</h3>' +
      '<ul>' + dish.ingredients.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>' +
      '</div>';
    dialog.showModal();
  }
});

closeButton.addEventListener('click', function () { dialog.close(); });
dialog.addEventListener('click', function (event) {
  if (event.target === dialog) dialog.close();
});

loadDishes();
