const $ = (s) => document.querySelector(s);
$('#year').textContent = new Date().getFullYear();

const menu = $('#menu'), links = $('#links');
const setMenu = (open) => { links.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.addEventListener('click', () => setMenu(!links.classList.contains('open')));
links.addEventListener('click', () => setMenu(false));

function el(tag, text, cls) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (cls) node.className = cls;
  return node;
}

fetch('/api/projects')
  .then((r) => { if (!r.ok) throw new Error(); return r.json(); })
  .then((projects) => {
    $('#project-list').replaceChildren(...projects.map((p) => {
      const card = el('article', '', 'card');
      const link = el('a', 'View on GitHub');
      link.href = p.url;
      card.append(el('h3', p.title), el('p', p.description), el('p', p.tech.join(' · '), 'tags'), link);
      return card;
    }));
  })
  .catch(() => { $('#project-list').textContent = 'Projects could not load. See github.com/vutukuruvasavi.'; });

$('#form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target, status = $('#status'), button = form.querySelector('button');
  button.disabled = true;
  status.textContent = 'Sending...';
  try {
    const r = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form)))
    });
    const data = await r.json();
    if (!r.ok) throw new Error(data.error);
    form.reset();
    status.textContent = 'Thank you, your message was sent.';
  } catch (err) {
    status.textContent = err.message || 'Could not send. Please email me instead.';
  }
  button.disabled = false;
});
