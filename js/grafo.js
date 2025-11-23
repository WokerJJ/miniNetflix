// NodoGrafo representa cada película/serie como un nodo dentro del grafo
export class NodoGrafo {
    constructor(pelicula) {
        this.pelicula = pelicula; // Objeto película/serie completo
        this.vecinos = [];        // Array de objetos relación: { nodoGrafo, tipoRelacion }
    }
}

// Grafo administra todos los nodos y sus conexiones (relaciones)
export class Grafo {
    constructor() {
        // 'nodos' es un objeto donde cada clave es el hashID de la película y su valor es el NodoGrafo correspondiente
        this.nodos = {};
    }

    // Crea y añade un nodo al grafo usando el objeto Pelicula (clave: hashID)
    agregarNodo(pelicula) {
        const nodo = new NodoGrafo(pelicula);   // Crea el NodoGrafo para la película
        this.nodos[pelicula.hashID] = nodo;     // Lo registra en el grafo bajo su ID
    }

    // Crea una relación entre dos películas por su ID (bidireccional) y la etiqueta el tipo de relación
    agregarRelacion(id1, id2, tipoRelacion) {
        // Busca los dos nodos a conectar
        const nodo1 = this.nodos[id1];
        const nodo2 = this.nodos[id2];
        // Si existen ambos nodos, crea la relación en ambos sentidos
        if (nodo1 && nodo2) {
            nodo1.vecinos.push({ nodo: nodo2, tipo: tipoRelacion }); // nodo1 apunta a nodo2
            nodo2.vecinos.push({ nodo: nodo1, tipo: tipoRelacion }); // nodo2 apunta a nodo1
        }
        // Así, si consultas cualquiera de los dos, permiten navegar hacia sus similares
    }

    // Busca las películas conectadas al nodo de 'id' por un tipo específico de relación
    buscarSimilares(id, tipoRelacion) {
        const nodo = this.nodos[id];   // Localiza el nodo a partir del ID
        if (!nodo) return [];
        return nodo.vecinos            // Filtra los vecinos con la relación indicada
            .filter(v => v.tipo === tipoRelacion)
            .map(v => v.nodo.pelicula); // Devuelve los objetos película de esos vecinos
    }
}
