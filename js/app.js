// --------------------------- Imports ---------------------------
import { Pelicula } from './modelos.js';
import { Catalogo } from './catalogo.js';
import { Grafo } from './grafo.js';
import { ArbolAVL } from './avl.js';

// ---------------------- Instancia Estructuras ------------------
// Crea las instancias únicas de las estructuras de datos principales.
const catalogo = new Catalogo();       // Lista enlazada: almacenamiento real
const grafo = new Grafo();             // Grafo: relaciones/similitudes
const arbol = new ArbolAVL();          // Árbol AVL: recomendaciones por puntaje

// ------------- Función para generar hash ID único --------------
function hashID(titulo, year) {
    let hash = 0, str = titulo + year;
    for (let i = 0; i < str.length; i++) {
        hash = (hash << 5) - hash + str.charCodeAt(i);
        hash |= 0;
    }
    return Math.abs(hash);
}

// ----------- Referencias a elementos de la interfaz ------------
// Acceso directo a formularios y zonas de visualización
const formAgregar = document.getElementById('formAgregar');
const formBuscar = document.getElementById('formBuscar');
const listaPeliculas = document.getElementById('listaPeliculas');
const resultadosBusqueda = document.getElementById('resultadosBusqueda');
const recomendacionesFeed = document.getElementById('recomendacionesFeed');

// ------------- Inicializa catálogo con datos semilla -----------
const peliculasDePrueba = [
    new Pelicula(hashID('Matrix', 1999), 'Matrix', 'Sci-Fi', 1999, ['Keanu Reeves', 'Laurence Fishburne']),
    new Pelicula(hashID('Inception', 2010), 'Inception', 'Sci-Fi', 2010, ['Leonardo DiCaprio']),
    new Pelicula(hashID('Titanic', 1997), 'Titanic', 'Drama', 1997, ['Leonardo DiCaprio', 'Kate Winslet']),
    new Pelicula(hashID('Breaking Bad', 2008), 'Breaking Bad', 'Drama', 2008, ['Bryan Cranston', 'Aaron Paul']),
    new Pelicula(hashID('Stranger Things', 2016), 'Stranger Things', 'Thriller', 2016, ['Millie Bobby Brown']),
    new Pelicula(hashID('Interstellar', 2014), 'Interstellar', 'Sci-Fi', 2014, ['Matthew McConaughey', 'Anne Hathaway']),
    new Pelicula(hashID('Friends', 1994), 'Friends', 'Comedia', 1994, ['Jennifer Aniston', 'Courteney Cox']),
    new Pelicula(hashID('Avengers', 2012), 'Avengers', 'Accion', 2012, ['Robert Downey Jr.', 'Chris Evans']),
    new Pelicula(hashID('El Señor de los Anillos', 2001), 'El Señor de los Anillos', 'Fantasia', 2001, ['Elijah Wood']),
    new Pelicula(hashID('The Office', 2005), 'The Office', 'Comedia', 2005, ['Steve Carell', 'John Krasinski']),
];

peliculasDePrueba.forEach(peli => {
    // Agrega película a la lista enlazada, al grafo y al árbol AVL.
    catalogo.agregar(peli);
    grafo.agregarNodo(peli.hashID);
    arbol.agregar(peli);

    // Crea relaciones de similitud por género entre películas
    catalogo.listar().forEach(p => {
        if (p.hashID !== peli.hashID && p.genero === peli.genero) {
            grafo.agregarRelacion(peli.hashID, p.hashID, 'similitud');
        }
    });
});

// ---- Renderiza lista completa al iniciar la aplicación ---------
renderizarLista();
renderizarRecomendaciones(obtenerRecomendaciones(arbol));

// --------- Evento para agregar nueva película/serie ------------
formAgregar.addEventListener('submit', function (event) {
    event.preventDefault();
    // Obtiene datos del formulario
    const titulo = document.getElementById('titulo').value;
    const genero = document.getElementById('genero').value.split(',').map(a => a.trim());
    const year = document.getElementById('year').value;
    //Actores opcionales
    let actores = [];
    const actoresInput = document.getElementById('actores');
    if (actoresInput && actoresInput.value.trim() !== "") { // validamos si se ingresan
        actores = actoresInput.value.split(',').map(a => a.trim());
    }

    const id = hashID(titulo, year); // generamos el id se la pelicula/serie, usando el titulo y el year
    const nuevaPelicula = new Pelicula(id, titulo, genero, year, actores);// creamos el objeto pelicula

    // Inserta en todas las estructuras
    if (!catalogo.buscarPorHash(id)) {
        catalogo.agregar(nuevaPelicula); // agregamos al catalogo
        grafo.agregarNodo(id);
        arbol.agregar(id);
    }

    // Relaciona nueva película con otras del mismo género
    catalogo.listar().forEach(p => {
        if (p.hashID !== id && p.genero === genero || (actores && actores.some(a => p.actores?.includes(a)))) {
            grafo.agregarRelacion(id, p.hashID, 'similitud');
        }
    });

    renderizarLista();
    formAgregar.reset();
    renderizarRecomendaciones(obtenerRecomendaciones(arbol)); // Actualiza recomendaciones
});

// ----------------- Evento de búsqueda --------------------------
formBuscar.addEventListener('submit', function(event) {
    event.preventDefault();
    const textoBusqueda = document.getElementById('busquedaTitulo').value;
    const resultados = buscarPeliculas(catalogo, grafo, arbol, textoBusqueda);
    renderizarBusqueda(resultados);
    renderizarRecomendaciones(obtenerRecomendaciones(arbol)); // Actualiza recomendaciones según búsquedas
});

// ----------- Renderiza la lista de películas -------------------
function renderizarLista() {
    const peliculas = catalogo.listar();
    listaPeliculas.innerHTML = '';
    peliculas.forEach(p => {
        const item = document.createElement('li');
        item.className = "list-group-item";
        item.textContent = `${p.titulo} (${p.genero}, ${p.year})`;
        listaPeliculas.appendChild(item);
    });
}

// ------- Función central de búsqueda con filtro exacto/similar -------
function buscarPeliculas(catalogo, grafo, arbolAVL, textoBusqueda) {
    // Paso 1: búsqueda exacta por título
    let resultadoExacto = null;
    let actual = catalogo.head;
    while (actual) {
        if (actual.data.titulo.toLowerCase() === textoBusqueda.toLowerCase()) {
            resultadoExacto = actual.data;
            break;
        }
        actual = actual.next;
    }

    if (resultadoExacto) {
        resultadoExacto.puntaje += 1;
        arbolAVL.eliminar(resultadoExacto); // Quita el nodo viejo del AVL
        arbolAVL.agregar(resultadoExacto);  // Lo inserta actualizado
        return [resultadoExacto];
    } else {
        // Paso 2: similares por título parcial
        const similares = [];
        actual = catalogo.head;
        while (actual) {
            if (actual.data.titulo.toLowerCase().includes(textoBusqueda.toLowerCase())) {
                similares.push(actual.data);
            }
            actual = actual.next;
        }
        // Paso 3: si no hay por título, busca por género
        if (similares.length === 0) {
            actual = catalogo.head;
            while (actual) {
                // Verifica si algún género coincide
                if (Array.isArray(actual.data.genero)) {
                    if (actual.data.genero.some(g => g.toLowerCase().includes(textoBusqueda.toLowerCase()))) {
                        similares.push(actual.data);
                    }
                } else if (typeof actual.data.genero === "string") {
                    if (actual.data.genero.toLowerCase().includes(textoBusqueda.toLowerCase())) {
                        similares.push(actual.data);
                    }
                }
                actual = actual.next;
            }
        }
        // Paso 4: si tampoco hubo por género, busca por actor
        if (similares.length === 0) {
            actual = catalogo.head;
            while (actual) {
                if (Array.isArray(actual.data.actores) && actual.data.actores.length > 0) {
                    if (actual.data.actores.some(a => a.toLowerCase().includes(textoBusqueda.toLowerCase()))) {
                        similares.push(actual.data);
                    }
                }
                actual = actual.next;
            }
        }
        // Actualiza puntajes de similares e inserta en AVL
        similares.forEach(peli => {
            peli.puntaje += 1;
            arbolAVL.eliminar(peli);
            arbolAVL.agregar(peli);
        });

        return similares; // Array de resultados similares
    }
}

// ------------ Muestra resultados de búsqueda -------------------
function renderizarBusqueda(peliculas) {
    resultadosBusqueda.innerHTML = '';
    if (peliculas.length === 0) {
        resultadosBusqueda.innerHTML = '<div class="alert alert-warning">No se encontraron resultados.</div>';
        return;
    }
    peliculas.forEach(p => {
        const item = document.createElement('div');
        item.className = "alert alert-info mb-2";
        item.textContent = `${p.titulo} (${p.genero}, ${p.year}) - Puntaje: ${p.puntaje}`;
        resultadosBusqueda.appendChild(item);
    });
}

// ------------ Recomienda películas en Cards Bootstrap ----------
function renderizarRecomendaciones(peliculas) {
    recomendacionesFeed.innerHTML = '';
    if (peliculas.length === 0) {
        recomendacionesFeed.innerHTML = '<div class="alert alert-warning">No hay recomendaciones.</div>';
        return;
    }
    peliculas.forEach(p => {
        const card = document.createElement('div');
        card.className = "col-12 col-sm-6 col-md-4 mb-3";
        card.innerHTML = `
          <div class="card h-100 shadow">
            <div class="card-body d-flex flex-column">
              <h5 class="card-title">${p.titulo}</h5>
              <h6 class="card-subtitle mb-2 text-muted">${p.genero} • ${p.year}</h6>
              <p class="card-text mt-auto"><b>Puntaje:</b> ${p.puntaje}</p>
              ${p.actores && p.actores.length > 0 ? `<p class="card-text"><b>Actores:</b> ${p.actores.join(', ')}</p>` : ""}
            </div>
          </div>
    `;
        recomendacionesFeed.appendChild(card);
    });
}

// --------- Devuelve las mejores películas recomendadas ----------
function obtenerRecomendaciones(arbolAVL, max = 10) {
    const idsRecomendadas = arbol.obtenerRecomendaciones(); // Solo hashIDs
    let peliculasRecomendadas = idsRecomendadas
        .map(id => catalogo.buscarPorHash(id))
        .filter(p => p && p.puntaje > 0); // Filtra las existentes y con puntaje

    // Filtrar para dejar solo una instancia por hashID
    const unicos = new Map();
    peliculasRecomendadas.forEach(p => {
        if (!unicos.has(p.hashID)) unicos.set(p.hashID, p);
    });
    peliculasRecomendadas = Array.from(unicos.values());

    peliculasRecomendadas = peliculasRecomendadas.sort((a, b) => b.puntaje - a.puntaje);
    return peliculasRecomendadas.slice(0, max);
}

