const items = [...document.querySelectorAll('.page-item')];
const pages = items.slice(1, -1);   // trang 1, 2, 3
const prev = items[0];
const next = items.at(-1);

pages.forEach((page, i) => {
  page.addEventListener('click', (e) => {
    e.preventDefault();             // không nhảy lên đầu trang

    pages.forEach((p) => {
      p.classList.remove('active');
      p.firstElementChild.removeAttribute('aria-current');
    });

    page.classList.add('active');
    page.firstElementChild.setAttribute('aria-current', 'page');

    prev.classList.toggle('disabled', i === 0);
    next.classList.toggle('disabled', i === pages.length - 1);
  });
});