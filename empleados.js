function calcular() {
  let horas = parseFloat(document.getElementById("horas").value);
  let costo = parseFloat(document.getElementById("costo").value);

  if (isNaN(horas) || isNaN(costo)) {
    alert("Por favor ingrese todos los datos.");
    return
  }
  
  let horasNormales = Math.min(horas, 40);
  let horasExtras = horas > 40 ? horas - 40 : 0; 

  let pagoNormal = horasNormales * costo;
  let pagoExtra = horasExtras * costo * 2; //Pago doble
  let subtotal = pagoNormal + pagoExtra;
  let ispt = subtotal * 0.10;
  let total = subtotal - ispt;

  //Mostrar en los campos
  document.getElementById("horasNormales").value = horasNormales;
  document.getElementById("horasExtras").value = horasExtras;
  document.getElementById("subtotal").value = subtotal.toFixed(2);
  document.getElementById("ispt").value = ispt.toFixed(2);
  document.getElementById("total").value = total.toFixed(2);
}