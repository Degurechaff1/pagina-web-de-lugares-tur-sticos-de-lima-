// Variables globales
let lugares = null;
let nombreLugares = [];
let lugarActual = 0;

// Elementos del DOM
const vistaCuadricula = document.getElementById('vista-cuadricula');
const vistaDetalle = document.getElementById('vista-detalle');
const tituloLugar = document.getElementById('titulo-lugar');
const imagenLugar = document.getElementById('imagen-lugar');
const infoCategoria = document.getElementById('info-categoria');
const infoDuracion = document.getElementById('info-duracion');
const infoDescripcion = document.getElementById('info-descripcion');
const listaAtracciones = document.getElementById('lista-atracciones');
const listaActividades = document.getElementById('lista-actividades');
const contenedorDetalle = document.getElementById('contenedor-detalle');
const comidasDiv = document.getElementById('comidas-lugar');
const hospedajeDiv = document.getElementById('hospedaje-lugar');

// Cargar JSON externo
async function cargarLugares() {
    try {
        const respuesta = await fetch('lima.json'); // Ajusta la ruta si es necesario
        if (!respuesta.ok) throw new Error('No se pudo cargar el JSON');
        lugares = await respuesta.json();
        nombreLugares = Object.keys(lugares);
        mostrarCuadricula();
    } catch (error) {
        console.error('Error cargando los lugares:', error);
        vistaCuadricula.innerHTML = "<p>No se pudieron cargar los lugares.</p>";
    }
}

// Iniciar
cargarLugares();

// Mostrar cuadrícula
function mostrarCuadricula() {
    vistaCuadricula.innerHTML = '';
    nombreLugares.forEach((nombre, indice) => {
        const lugar = lugares[nombre];
        const tarjeta = document.createElement('div');
        tarjeta.className = 'tarjeta mostrar';
        
        const imagen = document.createElement('img');
        imagen.src = lugar.Imagen;
        imagen.alt = nombre;
        
        const contenido = document.createElement('div');
        contenido.className = 'tarjeta-contenido';
        
        const titulo = document.createElement('h3');
        titulo.className = 'tarjeta-titulo';
        titulo.textContent = nombre;
        
        const descripcion = document.createElement('p');
        descripcion.className = 'tarjeta-descripcion';
        descripcion.textContent = lugar.Info.descripcion;
        
        tarjeta.onclick = () => mostrarDetalle(indice);
        
        contenido.appendChild(titulo);
        contenido.appendChild(descripcion);
        tarjeta.appendChild(imagen);
        tarjeta.appendChild(contenido);
        vistaCuadricula.appendChild(tarjeta);
    });
}

// Mostrar detalle
function mostrarDetalle(indice) {
    lugarActual = indice;
    actualizarDetalle();
    vistaCuadricula.style.display = 'none';
    vistaDetalle.style.display = 'block';
    contenedorDetalle.classList.add('mostrar');
    window.scrollTo(0,0);
}

// Volver a cuadrícula
function volverACuadricula() {
    vistaDetalle.style.display = 'none';
    vistaCuadricula.style.display = 'grid';
}

// Navegación
function lugarAnterior() {
    lugarActual = (lugarActual - 1 + nombreLugares.length) % nombreLugares.length;
    actualizarDetalle();
    window.scrollTo(0,0);
}

function lugarSiguiente() {
    lugarActual = (lugarActual + 1) % nombreLugares.length;
    actualizarDetalle();
    window.scrollTo(0,0);
}

// Actualizar detalle
function actualizarDetalle() {
    const nombre = nombreLugares[lugarActual];
    const lugar = lugares[nombre];

    tituloLugar.textContent = nombre;
    imagenLugar.src = lugar.Imagen;
    imagenLugar.alt = nombre;

    infoCategoria.textContent = `Categoría: ${lugar.Info.categoria}`;
    infoDuracion.textContent = `Duración aproximada: ${lugar.Info.duracion}`;
    infoDescripcion.textContent = lugar.Info.descripcion;

    // Atracciones
    listaAtracciones.innerHTML = '';
    lugar.Atracciones.forEach(a => {
        const li = document.createElement('li');
        li.textContent = a;
        listaAtracciones.appendChild(li);
    });

    // Actividades
    listaActividades.innerHTML = '';
    lugar.Actividades.forEach(a => {
        const li = document.createElement('li');
        li.textContent = a;
        listaActividades.appendChild(li);
    });

    // Color borde
    contenedorDetalle.style.borderLeft = lugar.color ? `5px solid ${lugar.color}` : 'none';

    // Mostrar comidas
    comidasDiv.innerHTML = '';
    if (lugar.Comidas) {
        lugar.Comidas.forEach(c => {
            const item = document.createElement('div');
            item.className = 'item-imagen';
            item.innerHTML = `
                <img src="${c.imagen}" alt="${c.nombre}">
                <p><strong>${c.nombre}</strong></p>
                <p>${c.descripcion}</p>
                <p><em>${c.direccion}</em></p>
            `;
            comidasDiv.appendChild(item);
        });
    }

    // Mostrar hospedaje
    hospedajeDiv.innerHTML = '';
    if (lugar.Alojamiento) {
        lugar.Alojamiento.forEach(h => {
            const item = document.createElement('div');
            item.className = 'item-imagen';
            item.innerHTML = `
                <img src="${h.imagen}" alt="${h.nombre}">
                <p><strong>${h.nombre}</strong></p>
                <p>${h.descripcion}</p>
                <p><em>${h.direccion}</em></p>
            `;
            hospedajeDiv.appendChild(item);
        });
    }
}
