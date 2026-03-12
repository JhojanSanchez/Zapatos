const boton1 = document.getElementById("boton1");

boton1.addEventListener("click", function() {
    alert("Producto agregado al carrito");
});

const boton2 = document.getElementById("boton2");

boton2.addEventListener("click", function() {
    alert("Producto agregado al carrito");
});

const boton3 = document.getElementById("boton3");

boton3.addEventListener("click", function() {
    alert("Producto agregado al carrito");
});

document.getElementById('btncarrito').addEventListener('click', function(){
    window.location.href = "./carrito.html";
});

document.getElementById('btninicio').addEventListener('click', function(){
    window.location.href = "./index.html";
});



