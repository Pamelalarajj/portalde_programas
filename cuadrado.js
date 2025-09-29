// Cuando se hace clic en el botón "Calcular"
document.getElementById("calcular").addEventListener("click", function() {
    const numero = document.getElementById("numero").value;
    const cuadroResultado = document.getElementById("resultado");

    // Si no se ingresa un número
    if (numero === "") {
        cuadroResultado.textContent = "⚠️ Por favor, ingresa un número.";
        cuadroResultado.classList.remove("mostrar");
        return;
    }

    // Calcular el cuadrado
    const resultado = numero * numero;

    // Mostrar el resultado dentro del cuadro
    cuadroResultado.textContent = `✅ El cuadrado de ${numero} es ${resultado}.`;

    // Agregar clase para cambiar el color del cuadro
    cuadroResultado.classList.add("mostrar");
});
