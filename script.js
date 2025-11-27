let pila = [];
const maxSize = 5;

function actualizarVisual() {
  const contenedor = document.getElementById("pilaVisual");
  contenedor.innerHTML = "";

  //Renderizar todos los elementos de la pila
  pila.forEach((valor, i) => {
    const elemento = document.createElement("div");
    elemento.className = "item";
    elemento.textContent = valor;
    elemento.title = `Posición ${i}`;
    contenedor.appendChild(elemento);
  });

  //Mostrar etiqueta del Tope
  if (pila.length > 0) {
    const tope = document.createElement("div");
    tope.className = "tope";
    tope.textContent = "⬆ Tope";
    contenedor.lastChild.appendChild(tope);
  }

  document.getElementById("contador").textContent = `Elementos actuales: ${pila.length}`;
}

function pushElemento() {
  const valor = document.getElementById("valor").value.trim();
  const mensaje = document.getElementById("mensajeError");
  mensaje.textContent = "";

  if (!valor) {
    mensaje.textContent = "Ingresa un valor antes de agregar.";
    return;
  }

  if (pila.length >= maxSize) {
    mensaje.textContent = "Error: Desbordamiento (pila llena)";
    return;
  }

  pila.push(valor);
  actualizarVisual();

  //Animación del nuevo bloque
  const items = document.querySelectorAll(".item");
  const nuevo = items[items.length - 1];
  nuevo.classList.add("animarPush");

  //Eliminar clase después de reproducir animación
  setTimeout(() => nuevo.classList.remove("animarPush"), 700);

  document.getElementById("valor").value = "";
}

function popElemento() {
  const mensaje = document.getElementById("mensajeError");
  mensaje.textContent = "";

  if (pila.length === 0) {
    mensaje.textContent = "Error: Subdesbordamiento (pila vacía)";
    return;
  }

  const contenedor = document.getElementById("pilaVisual");
  const ultimo = contenedor.lastChild;

  //Agregar clase de animación
  ultimo.classList.add("animarPop");

  //Esperar a que termine la animación antes de eliminar el bloque
  setTimeout(() => {
    pila.pop();
    actualizarVisual();
  }, 600);
}

function peekElemento() {
  const mensaje = document.getElementById("mensajeError");
  mensaje.textContent = "";

  if (pila.length === 0) {
    mensaje.textContent = "La pila está vacía.";
    return;
  }

  const topeValor = pila[pila.length - 1];
  mensaje.textContent = `Elemento en el Tope: "${topeValor}"`;

  const contenedor = document.getElementById("pilaVisual");
  const ultimo = contenedor.lastChild;

  //Añadir efecto de resaltado
  ultimo.classList.add("resaltadoPeek");
  setTimeout(() => ultimo.classList.remove("resaltadoPeek"), 1200);
}
