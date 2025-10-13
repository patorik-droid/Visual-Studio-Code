let nombreUsuario = prompt("Ingrese su nombre de usuario:");    
alert("Bienvenido " + nombreUsuario + " a nuestra tienda online de productos de automotor");

let productos = [
    { id: 1, nombre: "Aceite de motor", precio: 5000 },
    { id: 2, nombre: "Filtro de aire", precio: 3000 },      
    { id: 3, nombre: "Bujías", precio: 2000 },
    { id: 4, nombre: "Neumáticos", precio: 15000 },
    { id: 5, nombre: "Batería", precio: 12000 }
];      
let carrito = [];

function mostrarProductos() {                   
    let listaProductos = "Productos disponibles:\n";
    productos.forEach(producto => {
        listaProductos += `${producto.id}. ${producto.nombre} - $${producto.precio}\n`;
    });     
    alert(listaProductos);
}

function agregarAlCarrito(idProducto) {
    let producto = productos.find(p => p.id === idProducto);

    if (producto) {
        carrito.push(producto);

        alert(`${producto.nombre} ha sido agregado al carrito.`);
    } else {
        alert("Producto no encontrado.");
    }           
    actualizarCarrito();
}   
function actualizarCarrito() {
    let total = carrito.reduce((acc, producto) => acc + producto.precio, 0);
    let detallesCarrito = "Productos en el carrito:\n";     
    carrito.forEach(producto => {       
        detallesCarrito += `${producto.nombre} - $${producto.precio}\n`;
    }         
    );  
    detallesCarrito += `Total: $${total}`;
    alert(detallesCarrito);
}   


    

