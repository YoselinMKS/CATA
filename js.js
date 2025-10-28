const productos = [
    {
        nombre: 'Soul Star',
        descripcion: 'con lentejuelas negras con refuerzo del talón de ante negro',
        precio: 12000.00,
        imagen: 'imagen1.jpeg'
    },
    {
        nombre: 'Purestar',
        descripcion: 'Con estrella de piel blanca y refuerzo del talón con cristales marrones',
        precio: 13500.00,
        imagen: 'imagen2.jpeg'
    },
    {
        nombre: 'Hi Star',
        descripcion: 'Piel blanca con estrella de ante rosa y refuerzo del talón con purpurina rosa',
        precio: 14500.00,
        imagen: 'imagen3.jpeg'
    },
    {
        nombre: 'Super-Star',
        descripcion: 'Con refuerzo del talón con purpurina',
        precio: 16000.00,
        imagen: 'imagen4.jpeg'
    }
];

const catalogo = document.getElementById('catalogo');

function crearTarjetaProducto(producto) {
    const card = document.createElement('div');
    card.className = 'producto-card';

    const imagen = document.createElement('img');
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;

    const titulo = document.createElement('h2');
    titulo.textContent = producto.nombre;

    const descripcion = document.createElement('p');
    descripcion.textContent = producto.descripcion;

    const precio = document.createElement('span');
    precio.className = 'precio';
    precio.textContent = `$${producto.precio.toFixed(2)}`;

    const boton = document.createElement('button');
    boton.className = 'btn-comprar';
    boton.textContent = 'Comprar';

    card.appendChild(imagen);
    card.appendChild(titulo);
    card.appendChild(descripcion);
    card.appendChild(precio);
    card.appendChild(boton);

    return card;
}

function renderizarCatalogo() {
    productos.forEach(producto => {
        const tarjeta = crearTarjetaProducto(producto);
        catalogo.appendChild(tarjeta);
    });
}

window.onload = renderizarCatalogo;
