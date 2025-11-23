// NodoAVL: solo almacena el hashID único de la película/serie
export class NodoAVL {
    constructor(hashID) {
        this.hashID = hashID; // Identificador único de la película (no almacena el objeto)
        this.left = null;     // Hijo izquierdo
        this.right = null;    // Hijo derecho
        this.height = 1;      // Altura del nodo para balancear el árbol
    }
}

export class ArbolAVL {
    constructor() {
        this.root = null; // Nodo raíz del árbol AVL
    }

    // Calcula la altura de un nodo (necesario para balancear)
    altura(node) {
        return node ? node.height : 0;
    }

    // Obtiene el factor de balanceo de un nodo (altura izquierda - derecha)
    balance(node) {
        return node ? this.altura(node.left) - this.altura(node.right) : 0;
    }

    // Rotación simple a la derecha (caso desbalanceado izquierda-izquierda)
    rotacionDerecha(y) {
        const x = y.left;
        const T2 = x.right;

        // Realiza la rotación
        x.right = y;
        y.left = T2;

        // Actualiza alturas
        y.height = Math.max(this.altura(y.left), this.altura(y.right)) + 1;
        x.height = Math.max(this.altura(x.left), this.altura(x.right)) + 1;
        return x; // Nueva raíz tras la rotación
    }

    // Rotación simple a la izquierda (caso desbalanceado derecha-derecha)
    rotacionIzquierda(x) {
        const y = x.right;
        const T2 = y.left;

        // Realiza la rotación
        y.left = x;
        x.right = T2;

        // Actualiza alturas
        x.height = Math.max(this.altura(x.left), this.altura(x.right)) + 1;
        y.height = Math.max(this.altura(y.left), this.altura(y.right)) + 1;
        return y; // Nueva raíz tras la rotación
    }

    // Encuentra el nodo de menor valor a partir de uno dado (usado en eliminación)
    minValorNodo(node) {
        let actual = node;
        while (actual.left) actual = actual.left;
        return actual;
    }

    // Inserta un nuevo nodo por hashID, re-balanceando el árbol si es necesario
    insertar(node, hashID) {
        if (!node) return new NodoAVL(hashID); // Caso base: inserta el nodo

        // Inserta recursivamente por comparación de ID (único)
        if (hashID < node.hashID) node.left = this.insertar(node.left, hashID);
        else if (hashID > node.hashID) node.right = this.insertar(node.right, hashID);
        else return node; // Si ya existe ese ID, no duplica nodos

        // Actualiza la altura del nodo
        node.height = 1 + Math.max(this.altura(node.left), this.altura(node.right));

        // Realiza balanceo de acuerdo al factor de balanceo
        const balance = this.balance(node);

        // Casos de desbalance y rotación:
        if (balance > 1 && hashID < node.left.hashID)
            return this.rotacionDerecha(node); // Izquierda-Izquierda
        if (balance < -1 && hashID > node.right.hashID)
            return this.rotacionIzquierda(node); // Derecha-Derecha
        if (balance > 1 && hashID > node.left.hashID) {
            node.left = this.rotacionIzquierda(node.left);
            return this.rotacionDerecha(node); // Izquierda-Derecha
        }
        if (balance < -1 && hashID < node.right.hashID) {
            node.right = this.rotacionDerecha(node.right);
            return this.rotacionIzquierda(node); // Derecha-Izquierda
        }

        return node; // Devuelve nodo (posiblemente actualizado)
    }

    // Método público: inserta un hashID en el árbol AVL
    agregar(hashID) {
        this.root = this.insertar(this.root, hashID);
    }

    // Elimina un nodo por hashID, re-balanceando el árbol
    eliminarNodo(node, hashID) {
        if (!node) return node;

        // Busca y elimina el nodo correspondiente
        if (hashID < node.hashID) {
            node.left = this.eliminarNodo(node.left, hashID);
        } else if (hashID > node.hashID) {
            node.right = this.eliminarNodo(node.right, hashID);
        } else {
            // Nodo encontrado: tres casos
            if (!node.left || !node.right) { // 0 o 1 hijo
                node = node.left ? node.left : node.right;
            } else { // 2 hijos: reemplaza con el menor del subárbol derecho
                let sucesor = this.minValorNodo(node.right);
                node.hashID = sucesor.hashID;
                node.right = this.eliminarNodo(node.right, sucesor.hashID);
            }
        }

        if (!node) return node; // Si era hoja, termina aquí

        // Actualiza la altura
        node.height = 1 + Math.max(this.altura(node.left), this.altura(node.right));
        const balance = this.balance(node);

        // (Igual que en insertar) Casos de balanceo tras eliminar
        if (balance > 1 && this.balance(node.left) >= 0)
            return this.rotacionDerecha(node);
        if (balance > 1 && this.balance(node.left) < 0) {
            node.left = this.rotacionIzquierda(node.left);
            return this.rotacionDerecha(node);
        }
        if (balance < -1 && this.balance(node.right) <= 0)
            return this.rotacionIzquierda(node);
        if (balance < -1 && this.balance(node.right) > 0) {
            node.right = this.rotacionDerecha(node.right);
            return this.rotacionIzquierda(node);
        }
        return node; // Nodo actualizado
    }

    // Método público: elimina un hashID del árbol AVL
    eliminar(hashID) {
        this.root = this.eliminarNodo(this.root, hashID);
    }

    // Recorrido inorder que devuelve array de hashIDs ordenados
    inorder(node, lista = []) {
        if (node) {
            this.inorder(node.left, lista);
            lista.push(node.hashID);
            this.inorder(node.right, lista);
        }
        return lista;
    }

    // Método público: obtiene los IDs en orden
    obtenerRecomendaciones() {
        return this.inorder(this.root);
    }
}
