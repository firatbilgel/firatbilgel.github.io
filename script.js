const filter = document.querySelector('#publication-filter');
const publications = [...document.querySelectorAll('.publication')];
const count = document.querySelector('#publication-count');

filter?.addEventListener('change', () => {
  const field = filter.value;
  let visible = 0;
  for (const publication of publications) {
    const show = field === 'all' || publication.dataset.field.split(' ').includes(field);
    publication.hidden = !show;
    if (show) visible += 1;
  }
  count.textContent = `${visible} publication${visible === 1 ? '' : 's'}`;
});

document.querySelector('#current-year').textContent = String(new Date().getFullYear());
