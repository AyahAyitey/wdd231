import { initNavigation, setCopyright, initVideoLink } from './modules/common.js';

initNavigation();
setCopyright();
initVideoLink();
const params = new URLSearchParams(window.location.search);
const labels = {
  name: 'Your name',
  email: 'Email address',
  vendor: 'Vendor name',
  neighborhood: 'Neighborhood',
  specialty: 'What to order',
  consent: 'Confirmation'
};
const displayValue = {
  consent: (v) => (v === 'yes' ? 'Confirmed' : escapeHtml(v))
};
const container = document.querySelector('#submission-details');
const allowedFields = ['name','email','vendor','neighborhood','specialty','consent'];
container.innerHTML = allowedFields
  .filter((key) => params.has(key))
  .map((key) => {
    const raw = params.get(key) || '';
    const display = displayValue[key] ? displayValue[key](raw) : escapeHtml(raw);
    return `<dt>${labels[key]}</dt><dd>${display}</dd>`;
  })
  .join('');

function escapeHtml(value) {
  const element = document.createElement('span');
  element.textContent = value;
  return element.innerHTML;
}
