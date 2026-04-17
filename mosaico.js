fetch('productos.json')
  .then(res => res.json())
  .then(productos => {
    const imgs = document.querySelectorAll('.tw-product-img');
    const titulo = document.querySelector('.tw-product-info h2');
    const precio = document.querySelector('.tw-product-info p');
    const cta = document.querySelector('.tw-product-info a');

    // Wrap cada imagen en un link y agregar data attributes
    imgs.forEach((div, i) => {
      const p = productos[i];
      if (!p) return;

      div.dataset.nombre = p.nombre;
      div.dataset.precio = p.precio;

      // Wrap img en <a>
      const img = div.querySelector('img');
      const a = document.createElement('a');
      a.href = p.link;
      div.replaceChild(a, img);
      a.appendChild(img);

      // Hover
      div.addEventListener('mouseenter', () => {
        titulo.textContent = p.nombre;
        precio.textContent = p.precio;
      });
    });

    // CTA
    cta.textContent = 'SEE MORE';
    cta.href = 'store.html?seccion=colecciones';
  });