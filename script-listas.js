let lista = [];
const maxSize = 8; // Límite visual para que no se desborde demasiado

// Función principal de renderizado
function actualizarVisual() {
  const contenedor = document.getElementById("listaVisual");
  contenedor.innerHTML = ""; // Limpiar contenedor

  // 1. Dibujar cada nodo de la lista
  lista.forEach((valor, index) => {
    // Wrapper principal
    const wrapper = document.createElement("div");
    wrapper.className = "nodo-wrapper";
    wrapper.style.position = "relative"; // Para posicionar etiquetas head/tail

    // Estructura visual: [ Valor | Next ]
    const nodoCuerpo = document.createElement("div");
    nodoCuerpo.className = "nodo-cuerpo";
    nodoCuerpo.id = `nodo-${index}`; // ID para animaciones o búsqueda

    const divDato = document.createElement("div");
    divDato.className = "nodo-dato";
    divDato.textContent = valor;

    const divNext = document.createElement("div");
    divNext.className = "nodo-next";
    divNext.innerHTML = "&bull;"; // Un punto o texto pequeño representando el puntero

    nodoCuerpo.appendChild(divDato);
    nodoCuerpo.appendChild(divNext);
    wrapper.appendChild(nodoCuerpo);

    // Agregar Flecha (siempre que no sea el NULL final visual)
    const flecha = document.createElement("div");
    flecha.className = "flecha-conector";
    flecha.innerHTML = "&#10142;"; // Flecha unicode
    wrapper.appendChild(flecha);

    // Agregar etiquetas Head y Tail
    if (index === 0) {
      addEtiqueta(wrapper, "Head", "0px");
    }
    if (index === lista.length - 1) {
      addEtiqueta(wrapper, "Tail", "0px");
    }

    contenedor.appendChild(wrapper);
  });

  // 2. Agregar siempre el final NULL
  const nodoNull = document.createElement("div");
  nodoNull.className = "nodo-null";
  nodoNull.textContent = "NULL";
  contenedor.appendChild(nodoNull);

  // Actualizar contador
  document.getElementById("contador").textContent = `Nodos actuales: ${lista.length}`;
}

// Auxiliar para etiquetas flotantes
function addEtiqueta(padre, texto) {
  const etiqueta = document.createElement("div");
  etiqueta.className = "etiqueta-flotante";
  etiqueta.textContent = texto;
  // Ajuste fino de posición
  if(texto === "Head") etiqueta.style.left = "0";
  if(texto === "Tail") etiqueta.style.right = "25px";
  
  padre.appendChild(etiqueta);
}

// --- OPERACIONES ---

function obtenerValor() {
  const input = document.getElementById("valor");
  const valor = input.value.trim();
  const mensaje = document.getElementById("mensajeError");
  mensaje.textContent = "";
  
  if (!valor) {
    mensaje.textContent = "Ingresa un valor.";
    return null;
  }
  return valor;
}

function addHead() {
  const valor = obtenerValor();
  if (!valor) return;
  if (lista.length >= maxSize) {
    document.getElementById("mensajeError").textContent = "Lista llena (límite visual).";
    return;
  }

  lista.unshift(valor); // Agregar al inicio del array
  actualizarVisual();
  
  // Animación al nuevo Head
  const primerNodo = document.getElementById("nodo-0");
  if(primerNodo) primerNodo.classList.add("animar-entrada");
  
  document.getElementById("valor").value = "";
}

function addTail() {
  const valor = obtenerValor();
  if (!valor) return;
  if (lista.length >= maxSize) {
    document.getElementById("mensajeError").textContent = "Lista llena (límite visual).";
    return;
  }

  lista.push(valor); // Agregar al final del array
  actualizarVisual();

  // Animación al nuevo Tail
  const ultimoIndex = lista.length - 1;
  const ultimoNodo = document.getElementById(`nodo-${ultimoIndex}`);
  if(ultimoNodo) ultimoNodo.classList.add("animar-entrada");

  document.getElementById("valor").value = "";
}

function eliminarValor() {
  const valor = obtenerValor();
  if (!valor) return;

  const index = lista.indexOf(valor);
  
  if (index === -1) {
    document.getElementById("mensajeError").textContent = `Valor "${valor}" no encontrado.`;
    return;
  }

  // Animación visual de eliminación antes de borrar
  const nodoVisual = document.getElementById(`nodo-${index}`);
  if (nodoVisual) {
    nodoVisual.style.backgroundColor = "#d9534f";
    nodoVisual.style.transform = "scale(0.8)";
    setTimeout(() => {
      lista.splice(index, 1); // Eliminar del array
      actualizarVisual();
    }, 500);
  }
  document.getElementById("valor").value = "";
}

function buscarValor() {
  const valor = obtenerValor();
  if (!valor) return;

  const index = lista.indexOf(valor);
  const mensaje = document.getElementById("mensajeError");

  if (index === -1) {
    mensaje.textContent = `Valor "${valor}" no existe en la lista.`;
  } else {
    mensaje.style.color = "green";
    mensaje.textContent = `¡Encontrado en la posición ${index}!`; // Índice base 0
    
    const nodoVisual = document.getElementById(`nodo-${index}`);
    // Quitamos la clase si ya existía para reiniciar animación
    nodoVisual.parentElement.classList.remove("encontrado");
    void nodoVisual.offsetWidth; // Trigger reflow
    nodoVisual.parentElement.classList.add("encontrado");
  }
}

function limpiarLista() {
  lista = [];
  actualizarVisual();
  document.getElementById("mensajeError").textContent = "";
}

// Inicializar
document.addEventListener('DOMContentLoaded', actualizarVisual);