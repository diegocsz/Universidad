let btn = document.getElementById("btn");
let pic = document.getElementById("foto");

// Agregar un evento al botón
btn.addEventListener("click",function(){
    let practica1 = Number(document.getElementById("practica1").value);
    let practica2 = Number(document.getElementById("practica2").value);
    let practica3 = Number(document.getElementById("practica3").value);
    let promedio = (practica1+practica2+practica3)/3;
    if(promedio >= 11.5) pic="feliz";
    else pic="triste";
    foto.src=`../imagen/${pic}.jpg`;
});