const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.querySelector('span').textContent = open ? 'Close' : 'Menu';
  navigation.classList.toggle('is-open', open);
}

menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
matchMedia('(min-width: 616px)').addEventListener('change', () => setMenu(false));

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const tilt = document.querySelector('[data-tilt]');
const precisePointer = matchMedia('(pointer: fine)');

tilt.addEventListener('pointermove', (event) => {
  if (reducedMotion.matches || !precisePointer.matches) return;
  const bounds = tilt.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - .5;
  const y = (event.clientY - bounds.top) / bounds.height - .5;
  tilt.classList.add('is-tilting');
  tilt.style.setProperty('--tilt-x', `${y * -5}deg`);
  tilt.style.setProperty('--tilt-y', `${x * 6}deg`);
  tilt.style.setProperty('--shift-x', `${x * -13}px`);
  tilt.style.setProperty('--shift-y', `${y * -13}px`);
});

function resetTilt() {
  tilt.classList.remove('is-tilting');
  for (const property of ['--tilt-x', '--tilt-y', '--shift-x', '--shift-y']) {
    tilt.style.removeProperty(property);
  }
}
tilt.addEventListener('pointerleave', resetTilt);
reducedMotion.addEventListener('change', resetTilt);

if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  document.body.classList.add('has-reveal');
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove('is-pending');
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll('.reveal').forEach((element) => {
    if (element.getBoundingClientRect().top < innerHeight) return;
    element.classList.add('is-pending');
    observer.observe(element);
  });
  reducedMotion.addEventListener('change', () => {
    if (!reducedMotion.matches) return;
    observer.disconnect();
    document.querySelectorAll('.is-pending').forEach((element) => element.classList.remove('is-pending'));
  });
}

const serviceImages = {
  construction: ['construction.jpg', 'Tower crane and concrete structure at a construction site'],
  trade: ['port.jpg', 'Aerial view of a shipping container terminal'],
  development: ['architecture.jpg', 'Upward view of angular concrete architecture'],
  procurement: ['port.jpg', 'Shipping containers arranged in rows at a port'],
  consulting: ['brand-workspace.jpg', 'Branded notebook and presentation materials on a desk'],
};

const details = [...document.querySelectorAll('.service-list details')];
const serviceVisual = document.querySelector('.service-visual img');
const caption = document.querySelector('.service-visual figcaption');
let activeService = details[0];

for (const service of details) {
  service.addEventListener('toggle', () => {
    if (!service.open) return;
    activeService = service;
    for (const other of details) {
      if (other !== service) other.open = false;
    }

    const [filename, alt] = serviceImages[service.dataset.image];
    const source = './assets/' + filename;
    caption.textContent = service.querySelector('summary').textContent.trim();
    if (serviceVisual.getAttribute('src') === source) {
      serviceVisual.alt = alt;
      return;
    }

    const image = new Image();
    image.onload = () => {
      if (activeService !== service) return;
      serviceVisual.src = source;
      serviceVisual.alt = alt;
      serviceVisual.classList.remove('is-changing');
      requestAnimationFrame(() => serviceVisual.classList.add('is-changing'));
    };
    image.src = source;
  });
}

const enquiry = document.querySelector('#enquiry');
const fields = [enquiry.elements.namedItem('name'), enquiry.elements.namedItem('brief')];
for (const field of fields) {
  field.addEventListener('input', () => field.setCustomValidity(''));
}

document.querySelectorAll('[data-service]').forEach((link) => {
  link.addEventListener('click', () => {
    enquiry.elements.namedItem('service').value = link.dataset.service;
  });
});

enquiry.addEventListener('submit', (event) => {
  event.preventDefault();
  for (const field of fields) {
    if (field.value.trim()) continue;
    field.setCustomValidity('Please enter ' + (field.name === 'name' ? 'your name.' : 'a short project overview.'));
    field.reportValidity();
    return;
  }
  const form = new FormData(enquiry);
  const name = form.get('name').trim();
  const email = form.get('email').trim();
  const service = form.get('service');
  const brief = form.get('brief').trim();
  const content = [
    'Hello Real Black Trading & Project,',
    '',
    brief,
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    `Service: ${service}`,
  ].join('\r\n');

  window.location.href = enquiry.action + '?subject=' + encodeURIComponent(service + ' enquiry')
    + '&body=' + encodeURIComponent(content);
});

document.querySelector('#year').textContent = new Date().getFullYear();
