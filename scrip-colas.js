let cola = [];
const maxSize = 5;

function actualizarVisual() {
  const contenedor = document.getElementById("pilaVisual");
  contenedor.innerHTML = "";

  // Renderizar los elementos. La cola se visualiza de izquierda a derecha
  cola.forEach((valor, i) => {
    // Crear contenedor para elemento + etiqueta
    const contenedorElemento = document.createElement("div");
    contenedorElemento.className = "contenedor-elemento";
    
    // Crear el elemento de la cola
    const elemento = document.createElement("div");
    elemento.className = "item";
    elemento.textContent = valor;
    elemento.title = `Posición ${i}`;
    
    contenedorElemento.appendChild(elemento);

    // Etiqueta Frente solo en el primer elemento
    if (i === 0) {
      const frente = document.createElement("div");
      frente.className = "tope";
      frente.textContent = "⬅ Frente";
      contenedorElemento.appendChild(frente);
    }
    
    // Etiqueta Final solo en el último elemento
    if (i === cola.length - 1) {
      const final = document.createElement("div");
      final.className = "tope";
      final.textContent = "Final ➡";
      contenedorElemento.appendChild(final);
    }
    
    contenedor.appendChild(contenedorElemento);
  });

  document.getElementById("contador").textContent = `Elementos actuales: ${cola.length}`;
}

// Enqueue (Añadir al Final)
function enqueueElemento() {
  const valor = document.getElementById("valor").value.trim();
  const mensaje = document.getElementById("mensajeError");
  mensaje.textContent = "";

  if (!valor) {
    mensaje.textContent = "Ingresa un valor antes de agregar.";
    return;
  }

  if (cola.length >= maxSize) {
    mensaje.textContent = "Error: Desbordamiento (cola llena)";
    return;
  }

  // Enqueue: Añadir al final del array (push)
  cola.push(valor); 
  actualizarVisual();

  // Animación del nuevo bloque
  const contenedores = document.querySelectorAll(".contenedor-elemento");
  const nuevoContenedor = contenedores[contenedores.length - 1];
  const nuevoElemento = nuevoContenedor.querySelector(".item");
  
  nuevoElemento.classList.add("animarPush");
  setTimeout(() => nuevoElemento.classList.remove("animarPush"), 700);

  document.getElementById("valor").value = "";
}

// Dequeue (Eliminar del Frente)
function dequeueElemento() {
  const mensaje = document.getElementById("mensajeError");
  mensaje.textContent = "";

  if (cola.length === 0) {
    mensaje.textContent = "Error: Subdesbordamiento (cola vacía)";
    return;
  }

  const contenedores = document.querySelectorAll(".contenedor-elemento");
  const primerContenedor = contenedores[0];
  const primerElemento = primerContenedor.querySelector(".item");

  // Agregar clase de animación al elemento que sale (el primero)
  primerElemento.classList.add("animarPop");

  // Esperar a que termine la animación antes de eliminar el bloque
  setTimeout(() => {
    // Dequeue: Eliminar del frente del array (shift)
    cola.shift(); 
    actualizarVisual();
  }, 600);
}

// Peek (Ver Frente)
function peekElemento() {
  const mensaje = document.getElementById("mensajeError");
  mensaje.textContent = "";

  if (cola.length === 0) {
    mensaje.textContent = "La cola está vacía.";
    return;
  }

  // El elemento del frente es el primer elemento del array
  const frenteValor = cola[0]; 
  mensaje.textContent = `Elemento en el Frente: "${frenteValor}"`;

  const contenedores = document.querySelectorAll(".contenedor-elemento");
  const primerContenedor = contenedores[0];
  const primerElemento = primerContenedor.querySelector(".item");

  // Añadir efecto de resaltado al elemento del frente
  primerElemento.classList.add("resaltadoPeek");
  setTimeout(() => primerElemento.classList.remove("resaltadoPeek"), 1200);
}

// Inicializar la visualización al cargar la página
document.addEventListener('DOMContentLoaded', actualizarVisual);