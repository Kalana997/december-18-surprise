const target = new Date('2026-12-18T00:00:00+05:30').getTime();
const clock = document.querySelector('#clock');
const open = document.querySelector('#open');
const units = ['days', 'hours', 'mins', 'secs'];
const duration = [86400, 3600, 60, 1];
const counters = units.map(unit => {
  const item = document.createElement('span');
  const number = document.createElement('b');
  const label = document.createElement('small');
  label.textContent = unit;
  item.append(number, label);
  clock.append(item);
  return number;
});
for (let i = 0; i < 60; i++) {
  const star = document.createElement('i');
  const size = i % 3 + 1;
  star.style.cssText = `left:${(i * 79.33) % 100}%;top:${(i * 43.79) % 100}%;width:${size}px;height:${size}px;animation-delay:-${i / 10}s`;
  document.querySelector('#stars').append(star);
}
function renderClock() {
  let remaining = Math.max(0, Math.ceil((target - Date.now()) / 1000));
  clock.hidden = !remaining;
  document.querySelector('#when').hidden = !remaining;
  open.hidden = !!remaining;
  counters.forEach((counter, i) => {
    counter.textContent = String(Math.floor(remaining / duration[i])).padStart(2, '0');
    remaining %= duration[i];
  });
}
renderClock();
const timer = setInterval(() => {
  renderClock();
  if (!open.hidden) clearInterval(timer);
}, 500);
const captions = ['Sunlit lawn', 'Roses under the night sky', 'Crimson roses', 'Pastel florals at the temple', 'Rooftop in daylight', 'Seated floral portrait', 'White flowers after dark', 'Blue festival lights', 'University certificate portrait', 'Speaking at the university podium', 'Graduation in cream and gold', 'Scarlet dress on the steps'];
open.addEventListener('click', () => {
  document.querySelector('#gift').hidden = false;
  document.querySelector('#puppy-stop h2').focus({ preventScroll: true });
  document.querySelector('#puppy-stop').scrollIntoView();
});

document.querySelector('#send-puppy').addEventListener('click', () => {
  document.querySelector('#puppy-stop').hidden = true;
  document.querySelector('#portrait').hidden = false;
  document.querySelector('.wall').classList.add('deliver');
  document.querySelector('#portrait h2').focus({ preventScroll: true });
  document.querySelector('#portrait').scrollIntoView();
});

const album = document.querySelector('#open-album');
album.addEventListener('click', () => {
  const photos = document.querySelector('#photos');
  if (!photos.children.length) captions.forEach((alt, i) => {
    const card = document.createElement('figure');
    card.style.setProperty('--tilt', [-2, 1, 2, -1][i % 4] + 'deg');
    const img = document.createElement('img');
    img.src = 'photos/' + String(i + 1).padStart(2, '0') + '.jpg';
    img.alt = alt;
    img.loading = 'lazy';
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', 'View photo: ' + alt);
    button.append(img);
    button.addEventListener('click', () => {
      const dialog = document.querySelector('#lightbox');
      const full = dialog.querySelector('img');
      full.src = img.src;
      full.alt = alt;
      dialog.showModal();
    });
    card.append(button);
    photos.append(card);
  });
  const expanded = album.getAttribute('aria-expanded') === 'true';
  album.setAttribute('aria-expanded', String(!expanded));
  album.textContent = expanded ? 'Open the photo album ♡' : 'Close the photo album';
  photos.hidden = expanded;
  document.querySelector('#to-film').hidden = expanded;
});

document.querySelector('#to-film').addEventListener('click', () => {
  document.querySelector('#film').hidden = false;
});
const unseal = document.querySelector('#unseal');
unseal.addEventListener('click', () => {
  const letter = document.querySelector('#letter');
  letter.hidden = false;
  unseal.setAttribute('aria-expanded', 'true');
  unseal.querySelector('.envelope-label').textContent = 'Read your letter';
  letter.querySelector('h2').focus({ preventScroll: true });
  letter.scrollIntoView();
});

document.querySelector('#to-wish').addEventListener('click', () => {
  document.querySelector('#wish').hidden = false;
});

const blow = document.querySelector('#blow');
blow.addEventListener('click', () => {
  document.querySelector('#flame').hidden = true;
  document.querySelector('#puppy-party').hidden = false;
  document.querySelector('#wish').classList.add('celebrate');
  document.querySelector('#final-wish').textContent = 'One wish, two very good puppies, and a whole lot of birthday love. Happy birthday! — Lahiru';
  blow.disabled = true;
});