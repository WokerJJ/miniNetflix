# Sistema de Recomendación tipo Netflix — Proyecto en JavaScript

## Resumen

Este proyecto implementa un sistema simple de recomendación de películas y series que simula el funcionamiento de plataformas como Netflix, aplicando estructuras de datos avanzadas: **lista enlazada, grafo y árbol AVL**. Incluye una interfaz web responsiva (con Bootstrap), lógica modular en JavaScript y una experiencia de usuario clara para pruebas y demostración académica.

---

## ¿Cómo funciona el sistema?

### 1. **Lista enlazada:**  
Es la estructura principal de almacenamiento. Todas las películas y series agregadas al sistema (manual o automáticamente) se almacenan como nodos en una lista enlazada, facilitando el recorrido secuencial y operaciones básicas de alta y consulta.

### 2. **Grafo:**  
Cada película o serie es nodo en un grafo, el cual conecta títulos a través de relaciones de **similitud** (por ejemplo, género en común o actores compartidos). Las relaciones pueden crecer dinámicamente.  
El grafo se usa para sugerir títulos similares cuando una búsqueda no es exacta, mejorando la experiencia del usuario.

### 3. **Árbol AVL:**  
El árbol AVL sirve como soporte para las **recomendaciones**, manteniendo balance mientras almacena las IdHaqsh de las películas/series ordenadas de acuerdo al puntaje. El puntaje de una película incrementa cada vez que aparece en alguna búsqueda, haciendo que las recomendaciones sean dinámicas y reflejen el interés real.

### 4. **Hash como identificador único:**  
El sistema genera un identificador único para cada película o serie usando una función hash basada en el título y año. Esto garantiza unicidad y facilita la gestión de las estructuras.

---

## Funcionalidades principales

- **Agregar películas y series**: Desde un formulario, registrando título, género, año y opcionalmente actores.
- **Visualizar catálogo**: Lista detallada y actualizable de todos los títulos registrados.
- **Buscar**: Por título exacto (devuelve solo ese resultado) o por texto parcial (lista de similares según título o género).
- **Recomendaciones**: Basadas en puntaje, se visualizan como **cards** Bootstrap responsivas mostrando los títulos más populares según interacción.
- **Relaciones de similitud**: El grafo se actualiza automáticamente conectando nuevas películas con otras por criterios predefinidos.
- **Actores opcionales**: Se pueden omitir al agregar un título, el sistema es robusto frente a entradas vacías.

---

## Estructura del proyecto

```
proyecto-netflix/
│
├── index.html                # Interfaz principal
├── styles.css                # Estilos adicionales
├── /js
│   ├── app.js                # Lógica principal y control general
│   ├── modelos.js            # Clases Pelicula y NodoLista
│   ├── catalogo.js           # Lista enlazada y métodos asociados
│   ├── grafo.js              # Grafo y lógica de relaciones
│   └── avl.js                # Árbol AVL y métodos de balanceo
└── README.md                 # Este archivo
```

---

## Explicación técnica de la lógica

- **Registro de una nueva película/serie:**  
  - Se obtiene la información desde el formulario.
  - Se genera el ID hash.
  - Se crea el objeto Pelicula y se inserta en la lista enlazada (catálogo), nodo del grafo, y árbol AVL.
  - Se relaciona automáticamente con títulos de género/actores similares.

- **Búsqueda:**  
  - Si el texto es igual a un título ⇒ retorna solo ese resultado, sube su puntaje y rebalancea AVL.
  - Si no hay coincidencia exacta ⇒ retorna títulos similares mediante búsqueda parcial, actor o por género.
  - Todas las películas que aparecen como resultado incrementan su puntaje y el AVL se rebalancea.

- **Recomendaciones:**  
  - El árbol AVL queda siempre balanceado y ordenado por puntaje.
  - Solo se muestran como recomendación las películas/series con puntaje mayor a 0 y no hay duplicados en la vista.

- **Cards responsivas:**  
  - Las recomendaciones se renderizan como cards Bootstrap, ajustándose automáticamente al tamaño de pantalla.

---

## Validaciones y robustez

- **Actores opcionales**: Si el usuario no ingresa actores, la lógica los maneja como un arreglo vacío.
- **Sin duplicados**: Antes de agregar una película/serie, se verifica que no exista ya en el sistema.
- **Interfaz clara**: Manejo de alertas, mensajes y reset de formularios después de cada operación.

---

## ¿Cómo probar el sistema?

1. **Registra nuevas películas/series** desde el formulario.
2. **Haz búsquedas exactas y parciales** para cambiar el puntaje y observar el orden de las recomendaciones.
3. **Observa las recomendaciones**: a medida que buscas/interactúas, las más consultadas aparecen primero.
4. **Prueba relaciones**: Ingresa actores y géneros iguales para comprobar la conexión de similares en el grafo.

---

## Créditos y agradecimientos

Este sistema fue desarrollado como parte de una práctica académica para afianzar conocimientos de estructuras de datos y su aplicación real en proyectos web, siguiendo los criterios y recomendaciones del docente a cargo.