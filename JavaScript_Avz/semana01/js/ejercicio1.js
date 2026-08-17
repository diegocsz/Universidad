let btn = document.getElementById("btn");
let pic = document.getElementById("foto");

// Agregar un evento al botón
btn.addEventListener("click",function(){
    let ano = Number(document.getElementById("ano").value);
    let edad = 2026-ano;
    if(edad <= 5) pic="bebe";
    else if(edad > 5 && edad <= 12) pic = "nino";
    else if(edad > 12 && edad < 18) pic = "adolescente";
    else if(edad >= 18 && edad < 25) pic = "joven";
    else pic="adulto";
    foto.src=`../signo/${pic}.jpg`;
});