import { NodoLista } from "./modelos.js";

export class Catalogo {
    constructor() {
        this.head = null;
    }

    agregar(pelicula){
        const nuevoNodo = new NodoLista(pelicula);
        if(!this.head){
            this.head = nuevoNodo;
        }else {
            let actual = this.head;
            while (actual.next) actual = actual.next;
            actual.next = nuevoNodo;
        }
    }

    buscarPorHash(hashID) {
        let actual = this.head;
        while (actual) {
            if (actual.data.hashID === hashID) return actual.data;
            actual = actual.next;
        }
        return null;
    }

    listar() {
        let actual = this.head;
        const resultado = [];
        while (actual) {
            resultado.push(actual.data);
            actual = actual.next;
        }
        return resultado;
    }
}