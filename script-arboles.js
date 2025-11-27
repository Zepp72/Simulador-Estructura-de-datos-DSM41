class Nodo {
    constructor(valor) {
        this.valor = valor;
        this.izq = null;
        this.der = null;
        this.x = 0; // Coordenada visual X
        this.y = 0; // Coordenada visual Y
    }
}

let raiz = null;
const radioNodo = 22.5; // Mitad de 45px width
const nivelOffset = 60; // Distancia vertical entre niveles

// Insertar en lógica de datos (Recursivo)
function insertarLogica(nodo, valor) {
    if (valor < nodo.valor) {
        if (nodo.izq === null) {
            nodo.izq = new Nodo(valor);
        } else {
            insertarLogica(nodo.izq, valor);
        }
    } else if (valor > nodo.valor) {
        if (nodo.der === null) {
            nodo.der = new Nodo(valor);
        } else {
            insertarLogica(nodo.der, valor);
        }
    } else {
        // Valor duplicado
        mostrarError(`El valor ${valor} ya existe en el árbol.`);
    }
}

// Agregar Nodo desde el botón
function agregarNodo() {
    const input = document.getElementById("valor");
    const valor = parseInt(input.value);
    const mensaje = document.getElementById("mensajeError");
    mensaje.textContent = "";

    if (isNaN(valor)) {
        mensaje.textContent = "Por favor ingresa un número válido.";
        return;
    }

    if (raiz === null) {
        raiz = new Nodo(valor);
    } else {
        insertarLogica(raiz, valor);
    }

    actualizarVisual();
    input.value = "";
    input.focus();
}

// Buscar Nodo
function buscarNodo() {
    const input = document.getElementById("valor");
    const valor = parseInt(input.value);
    const mensaje = document.getElementById("mensajeError");
    mensaje.textContent = "";

    if (isNaN(valor)) return;

    const nodoEncontrado = buscarLogica(raiz, valor);
    
    // Resetear estilos previos
    document.querySelectorAll(".tree-node").forEach(n => n.classList.remove("encontrado"));

    if (nodoEncontrado) {
        mensaje.style.color = "green";
        mensaje.textContent = `¡Valor ${valor} encontrado!`;
        
        // Resaltar visualmente usando el ID único basado en el valor
        const elementoVisual = document.getElementById(`nodo-${valor}`);
        if(elementoVisual) elementoVisual.classList.add("encontrado");
    } else {
        mensaje.style.color = "red";
        mensaje.textContent = `Valor ${valor} no encontrado en el árbol.`;
    }
}

function buscarLogica(nodo, valor) {
    if (nodo === null) return null;
    if (valor === nodo.valor) return nodo;
    if (valor < nodo.valor) return buscarLogica(nodo.izq, valor);
    return buscarLogica(nodo.der, valor);
}

// Función principal de dibujado
function actualizarVisual() {
    const contenedor = document.getElementById("tree-container");
    contenedor.innerHTML = ""; // Limpiar todo

    if (raiz === null) return;

    const ancho = contenedor.clientWidth;
    // Calcular posiciones (X, Y) recursivamente
    // Raíz en el centro (x = ancho/2), Nivel 1 (y = 30)
    calcularPosiciones(raiz, ancho / 2, 40, ancho / 4);

    // 1. Crear capa SVG para las líneas
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.classList.add("tree-lines-svg");
    contenedor.appendChild(svg);

    // 2. Dibujar líneas y nodos
    dibujarArbol(raiz, contenedor, svg);
}

// Algoritmo para asignar coordenadas visuales
function calcularPosiciones(nodo, x, y, offset) {
    if (!nodo) return;
    
    nodo.x = x;
    nodo.y = y;

    // Hijos se desplazan a la izq/der reduciendo el offset a la mitad
    calcularPosiciones(nodo.izq, x - offset, y + nivelOffset, offset / 1.8);
    calcularPosiciones(nodo.der, x + offset, y + nivelOffset, offset / 1.8);
}

// Función recursiva para crear elementos DOM y líneas SVG
function dibujarArbol(nodo, contenedor, svg) {
    if (!nodo) return;

    // Crear línea hacia el hijo izquierdo
    if (nodo.izq) {
        crearLinea(svg, nodo.x, nodo.y, nodo.izq.x, nodo.izq.y);
        dibujarArbol(nodo.izq, contenedor, svg);
    }

    // Crear línea hacia el hijo derecho
    if (nodo.der) {
        crearLinea(svg, nodo.x, nodo.y, nodo.der.x, nodo.der.y);
        dibujarArbol(nodo.der, contenedor, svg);
    }

    // Crear el DIV del nodo (al final para que quede encima de las líneas)
    const el = document.createElement("div");
    el.className = "tree-node animar-entrada";
    el.textContent = nodo.valor;
    el.id = `nodo-${nodo.valor}`; // ID para búsqueda
    // Ajustar posición (centrado basado en width/height del nodo)
    el.style.left = `${nodo.x - radioNodo}px`;
    el.style.top = `${nodo.y - radioNodo}px`;
    
    contenedor.appendChild(el);
}

function crearLinea(svg, x1, y1, x2, y2) {
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", x1);
    line.setAttribute("y1", y1);
    line.setAttribute("x2", x2);
    line.setAttribute("y2", y2);
    svg.appendChild(line);
}

function limpiarArbol() {
    raiz = null;
    actualizarVisual();
    document.getElementById("mensajeError").textContent = "";
}

function generarAleatorio() {
    limpiarArbol();
    for(let i=0; i<7; i++) {
        let val = Math.floor(Math.random() * 100);
        if(raiz === null) raiz = new Nodo(val);
        else insertarLogica(raiz, val);
    }
    actualizarVisual();
}

function mostrarError(msg) {
    document.getElementById("mensajeError").style.color = "red";
    document.getElementById("mensajeError").textContent = msg;
}

// Inicializar y redibujar si cambia el tamaño de ventana
window.addEventListener("resize", actualizarVisual);
document.addEventListener('DOMContentLoaded', actualizarVisual);