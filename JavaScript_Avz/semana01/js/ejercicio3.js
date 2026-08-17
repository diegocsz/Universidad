let btn = document.getElementById("btn");
let res = document.getElementById("res");

function calcularRaices(a, b, c) {
    if (a === 0) {
        return "El coeficiente A debe ser diferente de 0.";
    }

    const discriminante = (b * b) - (4 * a * c);

    if (discriminante > 0) {
        const x1 = (-b + Math.sqrt(discriminante)) / (2 * a);
        const x2 = (-b - Math.sqrt(discriminante)) / (2 * a);
        return { x1: x1, x2: x2 };

    } else if (discriminante === 0) {
        const x1 = -b / (2 * a);
        return { x1: x1 };

    } else {
        const parteReal = -b / (2 * a);
        const parteImaginaria = Math.sqrt(-discriminante) / (2 * a);
        return {
            x1: `${parteReal} + ${parteImaginaria}i`,
            x2: `${parteReal} - ${parteImaginaria}i`
        };
    }
}

btn.addEventListener("click", function() {
    let a = Number(document.getElementById("coeficienteA").value);
    let b = Number(document.getElementById("coeficienteB").value);
    let c = Number(document.getElementById("coeficienteC").value);

    let resultadoRaices = calcularRaices(a, b, c);

    if (typeof resultadoRaices === "string") {
        res.textContent = resultadoRaices;
    } else {
        res.textContent = `X1: ${resultadoRaices.x1} | X2: ${resultadoRaices.x2}`;
    }
});