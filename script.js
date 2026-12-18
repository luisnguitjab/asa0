/* ==========================================================================
   1. SELECCIÓN DE ELEMENTOS DEL DOM (Requisito obligatorio de JS)
   Guardamos en constantes las referencias a los elementos de index.html
   ========================================================================== */

// Formulario completo
const asadoForm = document.getElementById("asado-form");

// Campos numéricos de entrada
const adultosInput = document.getElementById("adultos");
const ninosInput = document.getElementById("ninos");
const precioKiloInput = document.getElementById("precio-kilo");

// Lista (NodeList) con todos los checkboxes de extras opcionales
const extrasCheckboxes = document.querySelectorAll(".extra-checkbox");

// Botón para limpiar el formulario
const btnLimpiar = document.getElementById("btn-limpiar");

// Contenedor donde se mostrará el resultado final
const output = document.getElementById("output");

/* ==========================================================================
   2. FUNCIONES PROPIAS (Requisito obligatorio: mínimo 3 funciones,
      al menos una con parámetros y return)
   ========================================================================== */

/**
 * FUNCIÓN 1: Calcula los kilos de carne necesarios.
 * Recibe dos parámetros (adultos y niños) y devuelve el total con return.
 * Regla: 0.5 kg por adulto y 0.25 kg por niño.
 */
function calcularKilosCarne(cantidadAdultos, cantidadNinos) {
  const kilosAdultos = cantidadAdultos * 0.5;
  const kilosNinos = cantidadNinos * 0.25;
  return kilosAdultos + kilosNinos;
}

/**
 * FUNCIÓN 2: Recorre la lista de checkboxes y suma el costo de los marcados.
 * Cumple con el requisito opcional de bucle for...of y uso de Number().
 */
function calcularCostoExtras(listaExtras) {
  let totalExtras = 0; // Variable acumuladora que arranca en 0

  // Recorremos cada checkbox de la lista
  for (const extra of listaExtras) {
    // Solo sumamos su valor si el usuario tildó la casilla
    if (extra.checked) {
      totalExtras += Number(extra.value);
    }
  }

  return totalExtras;
}

/**
 * FUNCIÓN 3: Función principal que se ejecuta al enviar el formulario.
 * Valida los datos, realiza los cálculos y muestra el resultado en el DOM.
 */
function calcularAsado(e) {
  // Evita que el formulario recargue la página al presionar "Calcular Asado"
  e.preventDefault();

  // Convertimos los textos de los inputs a números con Number() (requisito obligatorio)
  const adultos = Number(adultosInput.value);
  const ninos = Number(ninosInput.value);
  const precioKilo = Number(precioKiloInput.value);

  // VALIDACIÓN CON IF (requisito obligatorio)
  // Verificamos que haya al menos 1 adulto, que niños no sea negativo y que el precio sea mayor a 0
  if (adultos <= 0 || Number.isNaN(adultos)) {
    alert("Por favor, ingresá al menos 1 adulto para calcular el asado.");
    output.classList.add("hide"); // Mantiene oculto el resultado si había uno previo
    return; // Corta la ejecución de la función para no mostrar datos erróneos
  }

  if (ninos < 0 || Number.isNaN(ninos)) {
    alert("La cantidad de niños no puede ser un número negativo.");
    output.classList.add("hide");
    return;
  }

  if (precioKilo <= 0 || Number.isNaN(precioKilo)) {
    alert("Por favor, ingresá un precio por kilo mayor a cero.");
    output.classList.add("hide");
    return;
  }

  // CÁLCULOS PRINCIPALES (combinando múltiples datos)
  const kilosTotales = calcularKilosCarne(adultos, ninos);
  const costoCarne = kilosTotales * precioKilo;
  const costoExtras = calcularCostoExtras(extrasCheckboxes);
  const costoTotal = costoCarne + costoExtras;
  const aportePorAdulto = costoTotal / adultos;
  const totalPersonas = adultos + ninos;

  // OPERADOR TERNARIO (requisito opcional de JS)
  // Elige un mensaje y una clase CSS según si asisten 10 o más personas
  const tipoEvento =
    totalPersonas >= 10
      ? "Gran asado multitudinario"
      : "Juntada tranquila a la parrilla";

  const claseEvento = totalPersonas >= 10 ? "evento-grande" : "evento-chico";

  // SALIDA EN EL DOM (requisito obligatorio: innerHTML + literal de plantilla)
  // Usamos .toFixed(2) para formatear los números con 2 decimales (requisito opcional)
  output.innerHTML = `
    <span class="${claseEvento}">${tipoEvento} (${totalPersonas} personas)</span>
    <hr />
    <p><strong>Carne a comprar:</strong> ${kilosTotales.toFixed(2)} kg</p>
    <p><strong>Costo de la carne:</strong> $${costoCarne.toFixed(2)}</p>
    <p><strong>Costo de extras seleccionados:</strong> $${costoExtras.toFixed(2)}</p>
    <hr />
    <p><strong>Costo total estimado:</strong> $${costoTotal.toFixed(2)}</p>
    <p><strong>Aporte por cada adulto (${adultos}):</strong> $${aportePorAdulto.toFixed(2)}</p>
  `;

  // Quitamos la clase "hide" para hacer visible el recuadro de resultados
  output.classList.remove("hide");
}

/**
 * FUNCIÓN 4: Restablece el formulario y vuelve a ocultar los resultados.
 * Cumple con el requisito opcional del botón Limpiar.
 */
function limpiarFormulario() {
  asadoForm.reset();           // Vuelve todos los inputs y checkboxes a su estado inicial
  output.innerHTML = "";       // Borra el contenido HTML generado anteriormente
  output.classList.add("hide"); // Vuelve a ocultar la caja de resultados
}

/* ==========================================================================
   3. EVENTOS (Requisito obligatorio: addEventListener)
   ========================================================================== */

// Escucha el envío del formulario y ejecuta calcularAsado (sin paréntesis)
asadoForm.addEventListener("submit", calcularAsado);

// Escucha el clic en el botón Limpiar y ejecuta limpiarFormulario
btnLimpiar.addEventListener("click", limpiarFormulario);