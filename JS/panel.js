// 🔥 Configuración Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCvH_BLnhxc9sjG57j0lDc5JQFDwBEWwwU",
  authDomain: "trexclusivo-5fdb3.firebaseapp.com",
  databaseURL: "https://trexclusivo-5fdb3-default-rtdb.firebaseio.com",
  projectId: "trexclusivo-5fdb3",
  storageBucket: "trexclusivo-5fdb3.appspot.com",
  messagingSenderId: "875491191784",
  appId: "1:875491191784:web:e9d6791fe1f4b4a0a0125d",
  measurementId: "G-Y75C7XKSDV"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.database();

// 🔑 Logout
document.getElementById("logoutBtn").addEventListener("click", async () => {
  await auth.signOut();
  window.location.href = "login.html";
});

// ➕ Talles dinámicos
const tallesContainer = document.getElementById("talles-container");
document.getElementById("agregar-talle-btn").addEventListener("click", () => {
  const div = document.createElement("div");
  div.classList.add("talles-stock");
  div.innerHTML = `
    <select class="talle-select">
      ${Array.from({length: 13}, (_, i) => `<option value="${33+i}">${33+i}</option>`).join("")}
    </select>
    <input type="number" class="stock-input" placeholder="Stock">
    <button type="button" class="eliminar-talle">X</button>
  `;
  tallesContainer.appendChild(div);

  div.querySelector(".eliminar-talle").addEventListener("click", () => {
    div.remove();
  });
});

// ➕ Agregar Producto
document.getElementById("agregarBtn").addEventListener("click", async () => {
  const nombre = document.getElementById("nombre").value;
  const precio = Number(document.getElementById("precio").value);
  const categoria = document.getElementById("categoria").value;
  const marca = document.getElementById("marca").value;
  const imagen = document.getElementById("imagen").value;

  // Construir talles
  const talles = {};
  tallesContainer.querySelectorAll(".talles-stock").forEach(div => {
    const talle = div.querySelector(".talle-select").value;
    const stock = Number(div.querySelector(".stock-input").value || 0);
    talles[talle] = stock;
  });

  const nuevoProducto = {
    nombre,
    precio,
    categoria,
    marca,
    imagen,
    talles,
    activo: true,
    creadoEn: new Date().toISOString()
  };

  try {
    await db.ref("productos").push(nuevoProducto);
    alert("✅ Producto agregado!");
    limpiarFormulario();
    cargarProductos();
  } catch (error) {
    console.error("❌ Error al agregar producto:", error);
    alert("Error al agregar producto");
  }
});

function limpiarFormulario() {
  document.getElementById("nombre").value = "";
  document.getElementById("precio").value = "";
  document.getElementById("imagen").value = "";
  document.getElementById("talles-container").innerHTML = "";
}

// 📦 Cargar Productos Existentes
function cargarProductos() {
  const lista = document.getElementById("productos-lista");
  lista.innerHTML = "";

  db.ref("productos").once("value", snapshot => {
    snapshot.forEach(childSnapshot => {
      const producto = childSnapshot.val();
      const div = document.createElement("div");
      div.classList.add("producto-item");

      div.innerHTML = `
        <strong>${producto.nombre}</strong> - $${producto.precio} <br>
        Marca: ${producto.marca} <br>
        Categoría: ${producto.categoria} <br>
        <img src="${producto.imagen}" width="100"><br>
        Talles: ${Object.entries(producto.talles || {}).map(([talle, cant]) => `${talle}: ${cant}`).join(", ")}
      `;

      lista.appendChild(div);
    });
  });
}

// 🚀 Cargar al abrir el panel
cargarProductos();
