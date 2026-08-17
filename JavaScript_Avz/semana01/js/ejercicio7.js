let btn = document.getElementById("btn");
let pic = document.getElementById("foto");
let res = document.getElementById("res");

// Agregar un evento al botón
btn.addEventListener("click",function(){
    let lugarSeleccionado = document.getElementById("curso").value;
    let costo = document.getElementById("costo").value;
    let tipo = document.querySelector('input[name="tipo"]:checked').value;

    switch (tipo) {
        case "estudiante": descuento = 0.30; break;
        case "nino": descuento = 0.50; break;
        case "adulto": descuento = 0.0; break;
    }

    precio = costo - costo*descuento;

    pic.src=`../turismo/${lugarSeleccionado.toUpperCase()}.jpg`;
    res.innerHTML = `El precio del pasaje con destino a ${lugarSeleccionado.toUpperCase()} es S/ ${precio.toFixed((2))}`;
});