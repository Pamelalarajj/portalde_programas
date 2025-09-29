function obtenerValores() {
    let n1 = document.getElementById("num1").value;
    let n2 = document.getElementById("num2").value;

    if (n1 === "" || n2 === "") {
        alert("Por favor, ingresa ambos números.");
        return null;
    }
    return [parseFloat(n1), parseFloat(n2)];
}


function sumar() {
    let valores = obtenerValores();
    if (valores) {
        document.getElementById("resultado").value = valores[0] + valores[1];
    }

}

function restar() {
    let valores = obtenerValores();
    if (valores) {
        document.getElementById("resultado").value = valores[0] - valores[1];
    }
}

function multiplicar() {
    let valores = obtenerValores();
    if (valores) {
        document.getElementById("resultado").value = valores[0] * valores[1];
    }
}

function dividir() {
    let valores = obtenerValores();
    if (valores) {
        if (valores[1] === 0) {
            alert("No se puede dividir entre 0");
            return;
        }
        document.getElementById("resultado").value = valores[0] / valores[1];
    }
}

function limpiar() {
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    document.getElementById("resultado").value = "";
}