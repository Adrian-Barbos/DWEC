/*
  Tarea 8 · DWEC · Adrián Barbos
  Formulario de inscripción.
*/

console.log("app.js cargado");

const form = document.querySelector("#inscripcion");

// ============================================================
// Mostrar y quitar los errores junto al campo
// ============================================================

function mostrarError(campo, mensaje) {
  campo.classList.add("is-invalid");

  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  aviso.textContent = mensaje;
  aviso.classList.add("d-block");
}

function quitarError(campo) {
  campo.classList.remove("is-invalid");

  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  aviso.textContent = "";
  aviso.classList.remove("d-block");

  if (campo.type === "radio") {
    form.querySelectorAll(`[name="${campo.name}"]`).forEach((radio) => {
      radio.classList.remove("is-invalid");
    });
  }
}

// ============================================================
// Ejercicio 4 · El mensaje de cada error
// ============================================================

const OBLIGATORIOS = {
  nombre: "Escribe tu nombre y apellidos.",
  email: "Escribe tu correo electrónico.",
  email2: "Repite tu correo electrónico.",
  nacimiento: "Introduce tu fecha de nacimiento.",
  modalidad: "Selecciona una modalidad.",
  taller: "Selecciona un taller.",
  condiciones: "Acepta las condiciones."
};

function mensajeDe(campo) {
  if (campo.validity.valueMissing) {
    return OBLIGATORIOS[campo.name || campo.id];
  }

  if (campo.validity.typeMismatch) {
    return "Introduce un correo electrónico válido.";
  }

  if (campo.validity.tooShort) {
    return "El nombre debe tener al menos 3 caracteres.";
  }

  if (campo.validity.patternMismatch ||
      campo.validity.rangeUnderflow ||
      campo.validity.rangeOverflow) {
    return campo.title;
  }

  if (campo.validity.customError) {
    return campo.validationMessage;
  }

  return campo.validationMessage;
}

// ============================================================
// Ejercicio 4 · La validación al enviar
// ============================================================

form.addEventListener("submit", (e) => {
  e.preventDefault();
  comprobarCorreos();

  const campos = e.target.querySelectorAll("input, select, textarea");
  let primerInvalido = null;

  campos.forEach((campo) => {
    if (campo.checkValidity()) {
      quitarError(campo);
    } else {
      mostrarError(campo, mensajeDe(campo));

      if (primerInvalido === null) {
        primerInvalido = campo;
      }
    }
  });

  if (primerInvalido !== null) {
    console.log("El formulario contiene errores");
    primerInvalido.focus();
    return;
  }

  console.log("Formulario válido");
  e.target.submit();
});

// ============================================================
// Ejercicio 5 · Eventos de los campos
// ============================================================

// Contador de caracteres

const comentarios = document.getElementById("comentarios");
const contador = document.getElementById("contador");

comentarios.addEventListener("input", () => {
  contador.textContent = comentarios.value.length + " de 200 caracteres";
});

// Nivel de JavaScript

const nivel = document.getElementById("nivel");
const valorNivel = document.getElementById("valorNivel");

nivel.addEventListener("input", () => {
  valorNivel.textContent = nivel.value;
});

// Comprobar que coinciden los correos

const email = document.getElementById("email");
const email2 = document.getElementById("email2");

function comprobarCorreos() {
  if (email2.value !== "" && email2.value !== email.value) {
    email2.setCustomValidity("Los dos correos no coinciden.");
    console.log("Los correos no coinciden");
  } else {
    email2.setCustomValidity("");

    if (email2.checkValidity()) {
      quitarError(email2);
    }
  }
}

email.addEventListener("input", () => {
  comprobarCorreos();
});

email2.addEventListener("input", () => {
  comprobarCorreos();
});

// Eliminar los errores al corregir los campos

const campos = form.querySelectorAll("input, select, textarea");

campos.forEach((campo) => {
  campo.addEventListener("input", () => {
    if (campo.checkValidity()) {
      quitarError(campo);
    }
  });
});

// Restablecer el formulario

form.addEventListener("reset", () => {
  campos.forEach((campo) => {
    quitarError(campo);
  });

  email2.setCustomValidity("");
  contador.textContent = "0 de 200 caracteres";
  valorNivel.textContent = "5";

  console.log("Formulario restablecido");
});

// ============================================================
// Ejercicio 6 · Resumen con FormData
// ============================================================
22                                                            
const verResumen = document.getElementById("verResumen");
const resumen = document.getElementById("resumen");
const avisoResumen = document.getElementById("avisoResumen");

verResumen.addEventListener("click", () => {
  const datos = new FormData(form);

  resumen.textContent = "";
  let cantidad = 0;

  for (const [campo, valor] of datos) {
    const li = document.createElement("li");
    li.classList.add("list-group-item");

    if (valor === "") {
      li.textContent = campo + ": (vacío)";
    } else {
      li.textContent = campo + ": " + valor;
    }

    resumen.appendChild(li);
    cantidad++;
  }

  avisoResumen.textContent = cantidad + " datos. Repite el correo no aparece porque no tiene name.";

  console.log("Resumen generado:", cantidad);
});