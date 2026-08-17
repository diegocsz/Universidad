let btn = document.getElementById("btn");
let pic = document.getElementById("foto");
let res = document.getElementById("res");

// Agregar un evento al botón
btn.addEventListener("click",function(){
    let talla = (Number(document.getElementById("talla").value) /100).toFixed(2);
    console.log(talla);
    let peso = Number(document.getElementById("peso").value);
    let imc = peso/(talla*talla);
    if(imc <= 15) pic="flaco";
    else if(imc > 15 && imc <= 22) pic = "normal";
    else pic="gordo";
    foto.src=`../signo/${pic}.jpg`;
    res.innerHTML=`imc=${imc.toFixed(2)}`;
});