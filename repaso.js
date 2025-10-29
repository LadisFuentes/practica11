// // debemos simular un sistema de inventario básico para una tienda. Deberán aplicar arrays de objetos, condicionales, bucles y funciones para gestionar productos y calcular totales.
// Imagina que estás desarrollando un sistema para llevar el control de productos en una tienda. Cada producto tiene:
// • 	Un nombre
// • 	Un precio
// • 	Una cantidad en stock
// El programa debe:
// 1. 	Crear un array de objetos llamado , donde cada objeto representa un producto.
// 2. 	Mostrar todos los productos disponibles (cantidad > 0).
// 3. 	Calcular el valor total del inventario (precio × cantidad de cada producto).
// 4. 	Permitir buscar un producto por nombre y mostrar su información.

const inventario=[
    {nombre:"camisa",precio:10.00,cantidad:11},
    {nombre:"Zapatos",precio:20.00,cantidad:3},
    {nombre:"Gorra",precio:8.00,cantidad:9},
    {nombre:"pantalon",precio:19.00,cantidad:21},
    {nombre:"Sudadera",precio:15.00,cantidad:0},
];

function mostrarDisoonibles(){
    console.log("Productos disponibles: ");
    for(const producto of inventario){
        console.log(`-${producto.nombre}:$${producto.precio} (${producto.cantidad} en stock)`);
    }
}

function calcularValorTotal() {
    let total = 0;
    for (const producto of inventario) {
        total += producto.precio * producto.cantidad;
    }
    return total;
}


function buscarProducto(nombreBuscado){
    const productoEncontrado=inventario.find(p=>p.nombre.toLowerCase()===nombreBuscado.toLowerCase());
   if (productoEnconttrado){
    console.log(`producto encontrado:`);
    console.log(`nombre: ${productoEncontrado.nombre}`);
    console.log(`precio: $${productoEncontrado.precio}`);
    console.log(`Cantidad en stock: ${productoEncontrado.cantidad}`);
   } else{
    console.log("Producto  no  encontrado en el inventario.");
   }
}

mostrarDisoonibles();

const valorTotal= calcularValorTotal();
onsole.log(`\nValor total del inventario: $${valorTotal.toFixed(2)}\n`);