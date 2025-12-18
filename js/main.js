class Libro {
    constructor(titulo, autor, estado) {
        this.titulo = titulo;
        this.autor = autor;
        this.estado = estado;
    }

    mostrarInfo() {
        // Corrección: Usamos ` ` para que ${} funcione correctamente
        console.log(`El libro "${this.titulo}" de ${this.autor} se encuentra ${this.estado}.`);
    }
}

let inventario = [];

do {
    let titulo = prompt("Ingrese el título del libro:");
    let autor = prompt("Ingrese el autor del libro:");
    let estado = prompt("Ingrese el estado del libro (Disponible/Prestado):");
    
    const nuevoLibro = new Libro(titulo, autor, estado);
    inventario.push(nuevoLibro);
    
} while (confirm("¿Desea agregar otro libro?"));

console.log("--- Inventario de la Biblioteca ---");
for (let libro of inventario) {
    libro.mostrarInfo();
}