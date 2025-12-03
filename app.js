// Función de validación usando módulo 10 (en el cliente)
function validarCedula(cedula) {
  // Eliminar todo lo que no sea dígito
  cedula = cedula.replace(/\D/g, "");

  // La cédula dominicana tiene 11 dígitos
  if (cedula.length !== 11) {
    return false;
  }

  // Evitar valores triviales como 00000000000, 11111111111, etc.
  if (/^(\d)\1{10}$/.test(cedula)) {
    return false;
  }

  // Algoritmo módulo 10: pesos 1,2,1,2,... desde la izquierda
  let suma = 0;
  for (let i = 0; i < 11; i++) {
    let digito = parseInt(cedula.charAt(i), 10);
    let multiplicador = (i % 2 === 0) ? 1 : 2;
    let producto = digito * multiplicador;

    if (producto >= 10) {
      producto = Math.floor(producto / 10) + (producto % 10);
      // o: producto -= 9;
    }

    suma += producto;
  }

  return (suma % 10 === 0);
}

// Manejo del formulario (sin fetch)
const formCedula = document.getElementById("formCedula");
const inputCedula = document.getElementById("cedula");
const divResultado = document.getElementById("resultado");

formCedula.addEventListener("submit", function (event) {
  event.preventDefault();

  const valor = inputCedula.value.trim();

  if (valor === "") {
    divResultado.textContent = "Por favor, introduce un número de cédula.";
    divResultado.className = "mensaje error";
    return;
  }

  const esValida = validarCedula(valor);

  if (esValida) {
    divResultado.textContent = "La cédula ES VÁLIDA según el módulo 10.";
    divResultado.className = "mensaje ok";
  } else {
    divResultado.textContent = "La cédula NO es válida según el módulo 10.";
    divResultado.className = "mensaje error";
  }
});

