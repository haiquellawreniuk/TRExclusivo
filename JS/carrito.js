// Inicializar carrito desde localStorage o vacío
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

// Función para actualizar el contador y mostrar los items en el carrito
function actualizarCarrito() {
  const contador = document.getElementById('contador-carrito');
  const lista = document.getElementById('lista-carrito');

  // Contador: suma todas las cantidades
  if (contador) {
    let totalItems = carrito.reduce((total, producto) => total + producto.cantidad, 0);
    contador.textContent = totalItems;
  }

  // Lista de productos
  if (lista) {
    lista.innerHTML = '';
    carrito.forEach((producto, index) => {
      const li = document.createElement('li');
      li.textContent = `${producto.nombre} - $${producto.precio} - Talle: ${producto.talle} - Cant: ${producto.cantidad}`;

      const btnEliminar = document.createElement('button');
      btnEliminar.textContent = 'X';
      btnEliminar.classList.add('btn-eliminar');
      btnEliminar.addEventListener('click', () => {
        carrito.splice(index, 1);
        guardarCarrito();
        actualizarCarrito();
      });

      li.appendChild(btnEliminar);
      lista.appendChild(li);
    });
  }
}

// Guardar carrito en localStorage
function guardarCarrito() {
  localStorage.setItem('carrito', JSON.stringify(carrito));
}

// Función para agregar un producto al carrito
function agregarAlCarrito(event) {
  const productoElem = event.target.closest('.producto-individual, .producto');
  if (!productoElem) return;

  const nombre = productoElem.querySelector('h1, h3')?.textContent;
  let precio = productoElem.querySelector('.precio')?.textContent.replace('$','').replace(/\./g,'').trim();
  precio = parseFloat(precio);

  const talle = productoElem.querySelector('#talle')?.value || '';
  const cantidad = parseInt(productoElem.querySelector('#cantidad')?.value || 1);

  if (!nombre) return;

  // Validar stock
  const stockMax = stockPorProducto[nombre]?.[talle] || 1;
  if(cantidad > stockMax){
    alert("La cantidad seleccionada supera el stock disponible!");
    return;
  }

  carrito.push({ nombre, precio, talle, cantidad });
  guardarCarrito();
  actualizarCarrito();
}

// Asignar evento a todos los botones de agregar al carrito
document.querySelectorAll('.btn-carrito').forEach(btn => {
  btn.addEventListener('click', agregarAlCarrito);
});

// Inicializar carrito al cargar la página
document.addEventListener('DOMContentLoaded', actualizarCarrito);
