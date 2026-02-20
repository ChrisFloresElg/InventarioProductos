// =======================================================
// Clase Producto
// Representa un producto dentro de un sistema de inventario
// =======================================================

class Producto {

    // Constructor: inicializa las propiedades del producto
    constructor(nombre, precio, stock) {
        this.nombre = nombre;   // Nombre del producto
        this.precio = precio;   // Precio unitario
        this.stock = stock;     // Cantidad disponible en inventario
    }

    // Método para vender una cantidad de productos
    vender(cantidad) {

        // Verifica si hay suficiente stock
        if (cantidad <= this.stock) {
            this.stock -= cantidad;

            return `Venta realizada: ${cantidad} unidad(es) de ${this.nombre}. Stock restante: ${this.stock}`;
        } else {
            return `No hay suficiente stock de ${this.nombre} para realizar la venta.`;
        }
    }

    // Método para reponer stock
    reponer(cantidad) {
        this.stock += cantidad;
        return `Stock de ${this.nombre} aumentado a ${this.stock}.`;
    }

    // Getter: devuelve información formateada del producto
    get informacion() {
        return `Producto: ${this.nombre} | Precio: $${this.precio} | Stock: ${this.stock}`;
    }

    // Método estático: compara precios entre dos productos
    static compararPrecio(prodA, prodB) {
        return prodA.precio > prodB.precio ? prodA.nombre : prodB.nombre;
    }
}


// =======================================================
// Creación de instancias (objetos)
// =======================================================

const prod1 = new Producto('Teclado', 25000, 10);
const prod2 = new Producto('Mouse', 12000, 5);

// Mostrar información inicial
console.log(prod1.informacion);

// Simular venta
console.log(prod1.vender(3));

// Reponer stock
console.log(prod1.reponer(5));

// Mostrar información actualizada
console.log(prod1.informacion);

// Comparar precios usando método estático
console.log(`El producto más caro es: ${Producto.compararPrecio(prod1, prod2)}`);


// =======================================================
// Uso de Arrow Function + filter()
// Filtrar productos con bajo stock (< 5)
// =======================================================

// Lista de productos
const listaProductos = [
    prod1,
    prod2,
    new Producto('Monitor', 55000, 2)
];

// Filtrar productos con stock menor a 5
const productosBajoStock = listaProductos.filter(prod => prod.stock < 5);

// Mostrar información de productos con bajo stock
console.log("Productos con bajo stock:");
console.log(productosBajoStock.map(prod => prod.informacion));