function agregarCarrito(nombre){
    document.getElementById("msgCatalogo").innerText= nombre + " agregado al carrito";

}
function confirmarPago(){
    const nombre = document.getElementById("pagoNombre").value;
    const tarjeta = document.getElementById("pagoTarjeta").value;
    if(nombre == "" || tarjeta == ""){
        document.getElementById("msgPago").innerText= "Por favor complete todos los campos";
    }else{
        document.getElementById("msgPago").innerText= "Gracias por su compra, " + nombre;
    }
}
function publicarProducto(){
    const nombre = document.getElementById("prodNombre").value;
    const imagen = document.getElementById("prodImagen").value;
    if(imagen == 0){
        document.getElementById("msgProducto").innerText= "Por favor seleccione una imagen";
    }else if(nombre == ""){
        document.getElementById("msgProducto").innerText= "Por favor ingrese un nombre para el producto";
    }else{
        document.getElementById("msgProducto").innerText= "Producto publicado: " + nombre;
    }
}
function actualizarStock(cantidad){
    const stock= document.getElementById("stockInput").value;
    if(stock == ""){
        document.getElementById("msgStock").innerText= "Por favor ingrese una cantidad";
    }else{
        document.getElementById("stockActual").innerText= stock;
        document.getElementById("msgStock").innerText= stock <=0 ? "Stock actualizado: " + stock + ". ¡Atención! El producto está agotado." : "Stock actualizado: " + stock;
    }
}
function enviarConsulta(){
    const correo = document.getElementById("contCorreo").value;
    const mensaje = document.getElementById("contMensaje").value;   
    if(correo == "" || mensaje == ""){
        document.getElementById("msgConsulta").innerText= "Por favor complete todos los campos";
    }else{
        document.getElementById("msgConsulta").innerText= "Consulta enviada. Nos pondremos en contacto con usted a la brevedad.";
    }
}

