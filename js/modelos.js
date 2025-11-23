export class Pelicula {
    constructor(hashID, titulo, genero, year, actores = []) {
        this.hashID = hashID;
        this.titulo = titulo;
        this.genero = genero;
        this.actores = actores;
        this.year = year;
        this.puntaje = 0;
    }
}

export class NodoLista {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}
