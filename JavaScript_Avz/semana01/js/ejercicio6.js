let btn = document.getElementById("btn");
let res = document.getElementById("res");

// Agregar un evento al botón
btn.addEventListener("click", function () {
    let importe = Number(document.getElementById("importe").value);
    let seleccionado = document.querySelector('input[name="meses"]:checked').value;
    
    switch (seleccionado) {
        case "6m":
            interes = 0.10;
            break;
        case "12m":
            interes = 0.20;
            break;
        case "18m":
            interes = 0.30;
            break;
    }
    
    let saldo = importe*(1 + interes);
    let porMes = saldo/parseInt(seleccionado);
    res.innerHTML = `Con un interés de S/ ${interes.toFixed(2)}, debe pagar S/ ${saldo.toFixed(2)},
    en cuotas de S/ ${porMes.toFixed(2)} al mes`
});