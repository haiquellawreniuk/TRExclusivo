// --- Toggle menú móvil ---
document.getElementById('menu-toggle').onclick = () => {
  document.getElementById('mobile-menu').classList.toggle('hidden');
};

// --- Cambiar imagen principal ---
function cambiarImagen(imagen) {
  const imgPrincipal = document.getElementById('imagen-principal');
  imgPrincipal.src = imagen.src;
}

// --- Tallas por producto ---
const tallesPorProducto = {
  "Nike 97 Futura Beige": [36, 37, 38, 39, 40, 41, 42],
  "Nike 97 Futura Bordo": [36, 37, 38, 39, 40, 41],
  "Nike 97 Gris": [36, 37, 38, 39, 40, 41],
  "Nike 97 Futura Verde": [36, 37, 38, 39, 40],
  "Nike 97 Futura Blanca": [36, 37, 38, 39, 40, 41, 42],
  "Nike 97 Futura Violeta": [36, 37, 38, 39],
  "Nike 97 Futura Pastel": [36, 37, 38, 39, 40],
  "47 Street Blancas": [36, 37, 38, 39, 40, 41, 42],
  "47 Street Rosada": [36, 37, 38, 39, 40],
  "47 Street Marron": [36, 37, 38, 39, 40, 41],
  "Ogiy TM Negras": [36, 37, 38, 39, 40],
  "Ogiy TM Blancas": [36, 37, 38, 39, 40, 41],
  "Jordan Retro 4 Negras": [36, 37, 38, 39, 40, 41, 42],
  "Nike Dunk Low Rosadas": [36, 37, 38, 39, 40],
  "Adidas Bad Bunny Blanca con Gris": [36, 37, 38, 39, 40, 41, 42],
  "DC Clasicas": [36, 37, 38, 39, 40],
  "97 Futura G5 Beige": [36, 37, 38, 39, 40, 41],
  "Nike 97 G5 Rosa Pastel": [36, 37, 38, 39],
  "Nike Air Force 1 Blancas": [36, 37, 38, 39, 40, 41, 42],
  "Nike 90 Blancas": [36, 37, 38, 39, 40],
  "Nike 90 Verde Agua": [36, 37, 38, 39, 40, 41],
  "Nike 90 Rosadas": [36, 37, 38, 39, 40],
  "Jordan Retro 4 G5 Blanca con Gris": [36, 37, 38, 39, 40, 41],
  "Jordan Retro 4 G5 Gris": [36, 37, 38, 39, 40],
  "Jordan Retro 4 G5 Verde": [36, 37, 38, 39, 40],
  "Jordan Retro 4 G5": [36, 37, 38, 39, 40, 41],
  "DN G5 Rosa con Amarillo": [36, 37, 38, 39, 40],
  "DN G5 Blanco Rojo": [36, 37, 38, 39, 40, 41],
  "DN G5 Negro con Verde": [36, 37, 38, 39, 40],
  "DN G5 Blanco con Negro": [36, 37, 38, 39, 40, 41],
  "DN G5 Gris": [36, 37, 38, 39, 40],
  "DN G5 Negra con Rosa": [36, 37, 38, 39, 40, 41],
  "DN G5 Negras": [36, 37, 38, 39, 40],
  "DN G5 Violetas": [36, 37, 38, 39, 40]
};

// --- Stock por producto ---
const stockPorProducto = {
  "Nike 97 Futura Beige": {36:5,37:8,38:3,39:10,40:7,41:2,42:4},
  "Nike 97 Futura Bordo": {36:4,37:6,38:5,39:7,40:3,41:2},
  "Nike 97 Gris": {36:5,37:6,38:4,39:8,40:5,41:3},
  "Nike 97 Futura Verde": {36:5,37:6,38:4,39:6,40:5},
  "Nike 97 Futura Blanca": {36:6,37:5,38:4,39:7,40:5,41:3,42:2},
  "Nike 97 Futura Violeta": {36:3,37:5,38:2,39:4},
  "Nike 97 Futura Pastel": {36:4,37:5,38:3,39:4,40:2},
  "47 Street Blancas": {36:6,37:5,38:4,39:5,40:4,41:3,42:2},
  "47 Street Rosada": {36:5,37:4,38:3,39:4,40:2},
  "47 Street Marron": {36:5,37:4,38:3,39:4,40:3,41:2},
  "Ogiy TM Negras": {36:5,37:4,38:3,39:4,40:2},
  "Ogiy TM Blancas": {36:6,37:5,38:4,39:5,40:3,41:2},
  "Jordan Retro 4 Negras": {36:5,37:6,38:5,39:6,40:5,41:4,42:3},
  "Nike Dunk Low Rosadas": {36:5,37:4,38:3,39:4,40:2},
  "Adidas Bad Bunny Blanca con Gris": {36:5,37:6,38:5,39:6,40:5,41:4,42:3},
  "DC Clasicas": {36:5,37:4,38:3,39:4,40:2},
  "97 Futura G5 Beige": {36:4,37:5,38:3,39:5,40:3,41:2},
  "Nike 97 G5 Rosa Pastel": {36:3,37:4,38:2,39:3},
  "Nike Air Force 1 Blancas": {36:6,37:5,38:4,39:5,40:4,41:3,42:2},
  "Nike 90 Blancas": {36:5,37:4,38:3,39:4,40:2},
  "Nike 90 Verde Agua": {36:5,37:4,38:3,39:4,40:3,41:2},
  "Nike 90 Rosadas": {36:5,37:4,38:3,39:4,40:2},
  "Jordan Retro 4 G5 Blanca con Gris": {36:5,37:4,38:3,39:4,40:3,41:2},
  "Jordan Retro 4 G5 Gris": {36:5,37:4,38:3,39:4,40:2},
  "Jordan Retro 4 G5 Verde": {36:5,37:4,38:3,39:4,40:2},
  "Jordan Retro 4 G5": {36:5,37:4,38:3,39:4,40:3,41:2},
  "DN G5 Rosa con Amarillo": {36:4,37:5,38:3,39:4,40:2},
  "DN G5 Blanco Rojo": {36:5,37:4,38:3,39:4,40:3,41:2},
  "DN G5 Negro con Verde": {36:5,37:4,38:3,39:4,40:2},
  "DN G5 Blanco con Negro": {36:5,37:4,38:3,39:4,40:3,41:2},
  "DN G5 Gris": {36:4,37:5,38:3,39:4,40:2},
  "DN G5 Negra con Rosa": {36:5,37:4,38:3,39:4,40:3,41:2},
  "DN G5 Negras": {36:5,37:4,38:3,39:4,40:2},
  "DN G5 Violetas": {36:4,37:5,38:3,39:4,40:2}
};

// --- Cargar talles y actualizar stock máximo ---
function cargarTalles(productoNombre){
  const selectTalle = document.getElementById("talle");
  const inputCantidad = document.getElementById("cantidad");
  selectTalle.innerHTML = "";

  const talles = tallesPorProducto[productoNombre];
  if(!talles) return;

  talles.forEach(talle=>{
    const option = document.createElement("option");
    option.value = talle;
    option.textContent = talle;
    selectTalle.appendChild(option);
  });

  const primerTalle = talles[0];
  inputCantidad.max = stockPorProducto[productoNombre]?.[primerTalle] || 1;
  inputCantidad.value = 1;
}

// --- Al cambiar el talle, actualizar stock máximo ---
document.getElementById("talle").addEventListener("change", function(){
  const nombreProducto = document.querySelector(".producto-info h1").textContent;
  const talleSeleccionado = this.value;
  const inputCantidad = document.getElementById("cantidad");
  const maxStock = stockPorProducto[nombreProducto]?.[talleSeleccionado] || 1;
  inputCantidad.max = maxStock;
  if(inputCantidad.value > maxStock) inputCantidad.value = maxStock;
});

// --- Ejecutar al cargar la página ---
document.addEventListener("DOMContentLoaded", () => {
  const nombreProducto = document.querySelector(".producto-info h1").textContent;
  cargarTalles(nombreProducto);
});
