let btn = document.getElementById("btn");
let pic = document.getElementById("foto");

// Agregar un evento al botón
btn.addEventListener("click",function(){
    let lado1 = Number(document.getElementById("lado1").value);
    let lado2 = Number(document.getElementById("lado2").value);
    let lado3 = Number(document.getElementById("lado3").value);
    //let promedio = (practica1+practica2+practica3)/3;
    if(lado1 == lado2 && lado2 == lado3 ) pic="equilatero";
    else if(lado1 == lado2 || lado2 == lado3 ) pic="isoceles";
    else pic="escaleno";
    foto.src=`../signo/${pic}.jpg`;
});