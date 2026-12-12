// Calculadora educativa: no envía ni almacena información.
const monto = document.querySelector('#monto');
const plazo = document.querySelector('#plazo');
const formato = new Intl.NumberFormat('es-MX', {style:'currency', currency:'MXN'});
function calcularAhorro() {
  document.querySelector('#monto-valor').textContent = formato.format(Number(monto.value));
  document.querySelector('#resultado').textContent = formato.format(Number(monto.value) / Number(plazo.value));
}
monto.addEventListener('input', calcularAhorro);
plazo.addEventListener('change', calcularAhorro);
calcularAhorro();
