/*
  Tarea 9 · DWEC · [Tu nombre y apellidos]
  Laboratorio de eventos.

  Cómo usar esta plantilla:
  · El HTML ya está hecho. Escribe tu código donde pone TODO y, cuando termines, borra el TODO.
  · Los eventos, con addEventListener. El atributo onclick y la propiedad .onclick solo salen
    en el ejercicio 1, para compararlos.
  · Flechas en los callbacks; declaración, function nombre() { ... }, para las funciones con nombre.
    Dentro de una flecha, this NO es el elemento: usa e.target o e.currentTarget.
  · Los resultados se pintan en la página con createElement, textContent, classList y append.
    Nada de alert().
  · Cada ejercicio deja también su rastro en la consola con console.log().
  · let y const, nunca var. Compara siempre con ===. Comillas rectas.
  · El ejercicio 6 (cookies) solo funciona con Live Server, no abriendo el archivo con doble clic.
*/

console.log("app.js cargado");


// ============================================================
// Ejercicio 1 · Tres formas de enganchar un evento
// ============================================================

const registro1 = document.querySelector("#registro1");

// Ya está hecha: escribe una línea en el registro del ejercicio 1
function anotar1(forma, texto) {
  const li = document.createElement("li");
  li.classList.add("list-group-item", "py-1");
  const negrita = document.createElement("strong");
  negrita.textContent = forma;
  li.append(negrita, `: ${texto}`);
  registro1.append(li);
  console.log(`Ejercicio 1 · ${forma}: ${texto}`);
}

// Forma 1: el atributo onclick del HTML llama a esta función. Ya está hecha: es el modelo
function formaAtributo() {
  anotar1("atributo onclick", "mezcla HTML y JavaScript; solo se ve en código antiguo");
}

//Forma 2
const btnPropiedad = document.getElementById("btnPropiedad");

btnPropiedad.onclick = () => {
  anotar1("propiedad .onclick", "primer manejador");
  console.log("Asignado primer manejador con onclick");
};

btnPropiedad.onclick = () => {
  anotar1("propiedad .onclick", "segundo manejador");
  console.log("Asignado segundo manejador con onclick");
};


//Forma 3
const btnListener = document.querySelector("#btnListener");

btnListener.addEventListener("click", () => {
  anotar1("addEventListener", "primer manejador");
});

btnListener.addEventListener("click", () => {
  anotar1("addEventListener", "segundo manejador");
});

// btnUnavez
const btnUnaVez = document.querySelector("#btnUnaVez");

btnUnaVez.addEventListener("click", (e) => {
  anotar1("once", "solo responde al primer clic");
  e.currentTarget.textContent = "Ya no responde";
}, { once: true });

// Ya está hecha: vacía el registro (también la usa el atajo del ejercicio 2)
function limpiarRegistro1() {
  registro1.textContent = "";
}

//Limpiar1 llame a limpiarRegistro1() al pulsarlo.
const limpiar1 = document.querySelector("#limpiar1");

limpiar1.addEventListener("click", (e) => {
  e.preventDefault();
  limpiarRegistro1();
  console.log("Registro 1 limpiado");
});

// ============================================================
// Ejercicio 2 · Teclado
// ============================================================

const teclas = document.querySelector("#teclas");
const tecla = document.querySelector("#tecla");
const codigo = document.querySelector("#codigo");

// Ya está hecha: enciende (verde) o apaga la etiqueta de una tecla modificadora
function marcar(etiqueta, pulsada) {
  etiqueta.classList.toggle("text-bg-success", pulsada);
  etiqueta.classList.toggle("text-bg-light", !pulsada);
}

const mayus = document.querySelector("#mayus");
const ctrl = document.querySelector("#ctrl");
const alt = document.querySelector("#alt");

teclas.addEventListener("keydown", (e) => {
  tecla.textContent = e.key;
  codigo.textConent = e.code;
  marcar(mayus, e.shiftKey);
  marcar(ctrl,e.ctrlKey );
  marcar(alt, e.altKey );
  console.log("key", e.key, "| code:", e.code);
})

const soloCifras = document.querySelector("#soloCifras");
const aviso2 = document.querySelector("#aviso2");

soloCifras.addEventListener("keydown", (e) => {
  if (e.key.length === 1 && !"0123456789".includes(e.key) && !e.ctrlKey) {
    e.preventDefault();
    aviso2.textContent = `«${e.key}» no es una cifra: no se escribe.`;
    console.log("Tecla bloqueada:", e.key);
  } else {
    aviso2.textContent = "";
  }
});

const soloLetras = document.querySelector("#soloLetras");
const avisoLetras = document.querySelector("#avisoLetras");
const letras = "abcdefghijklmnñopqrstuvwxyzABCDEFGHIJKLMNÑOPQRSTUVWXYZáéíóúÁÉÍÓÚüÜ ";

soloLetras.addEventListener("keydown", (e) => {
  if (e.key.length === 1 && !letras.includes(e.key) && !e.ctrlKey) {
    e.preventDefault();
    avisoLetras.textContent = `«${e.key}» no es una letra: no se escribe.`;
    console.log("Tecla bloqueada:", e.key);
  } else {
    avisoLetras.textContent = "";
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    limpiarRegistro1();
    registro3.textContent = "";
    teclas.value = "";
    tecla.textContent = "–";
    codigo.textContent = "–";
    console.log("Esc: todo limpiado");
  }
});

// ============================================================
// Ejercicio 3 · Captura y burbujeo
// ============================================================

const registro3 = document.querySelector("#registro3");
const verCaptura = document.querySelector("#verCaptura");
const pararEnMedio = document.querySelector("#pararEnMedio");
let ultimoEvento = null;

// Ya está hecha: escribe en #registro3 la fase y la caja que está escuchando (e.currentTarget).
// El MISMO objeto event viaja por las tres cajas: si llega otro, es un clic nuevo y la lista empieza de cero.
function anotar3(e, fase) {
  if (e !== ultimoEvento) {
    registro3.textContent = "";
    ultimoEvento = e;
  }
  const li = document.createElement("li");
  li.textContent = `${fase} en ${e.currentTarget.id} (target: ${e.target.id})`;
  registro3.append(li);
  console.log(`Ejercicio 3 · ${li.textContent}`);
}

const cajas = document.querySelectorAll("#exterior, #medio, #interior");

cajas.forEach((caja) => {
  
  caja.addEventListener("click", (e) => {
    if (verCaptura.checked) {
      anotar3(e, "captura");
    }
  }, true);

  caja.addEventListener("click", (e) => {
    anotar3(e, "burbujeo");
    if (pararEnMedio.checked && e.currentTarget.id === "medio") {
      e.stopPropagation();
      registro3.lastElementChild.append(" → stopPropagation()");
    }
  });
});

// ============================================================
// Ejercicio 4 · Delegación: un solo manejador para toda la lista
// ============================================================

const ideas = document.querySelector("#ideas");
const idea = document.querySelector("#idea");

// Ya está hecha: cuenta las ideas tachadas y escribe «1 de 3» en #totalIdeas
function actualizarTotal() {
  const hechas = ideas.querySelectorAll(".text-decoration-line-through").length;
  document.querySelector("#totalIdeas").textContent = `${hechas} de ${ideas.children.length}`;
}

function crearIdea(texto) {
  const li = document.createElement("li");
  li.className = "list-group-item d-flex align-items-center";

  const span = document.createElement("span");
  span.className = "flex-grow-1";
  span.textContent = texto;

  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "btn-close";
  boton.setAttribute("aria-label", "Borrar");

  li.append(span, boton);
  ideas.append(li);
  console.log("Idea creada:", texto);
}

const formIdea = document.querySelector("#formIdea");

formIdea.addEventListener("submit", (e) => {
  e.preventDefault();
  const texto = idea.value.trim();

  if (texto === "") {
    idea.classList.add("is-invalid");
    console.log("Idea vacía: no se añade");
    return;
  }

  idea.classList.remove("is-invalid");
  crearIdea(texto);
  e.target.reset();
  actualizarTotal();
});

ideas.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (li === null) {
    return;
  }

  if (e.target.classList.contains("btn-close")) {
    li.remove();
    console.log("Idea borrada");
  } else {
    li.classList.toggle("text-decoration-line-through");
    li.classList.toggle("text-body-secondary");
    console.log("Idea tachada o destachada");
  }

actualizarTotal();
});

ideas.addEventListener("dblclick", (e) => {
  const li = e.target.closest("li");
  if (li === null) {
    return;
  }

  li.classList.toggle("bg-warning-subtle");
  li.classList.toggle("border-warning");
  const destacada = li.classList.contains("bg-warning-subtle");
  console.log(destacada ? "Idea destacada con doble clic" : "Idea sin destacar");
});



// ============================================================
// Ejercicio 5 · Comprobador con expresiones regulares
// ============================================================

const REGLAS = {
  dni: /^[0-9]{8}[A-Z]$/i,                                     // ya está hecha: es el modelo                                  // ya está hecha: es el modelo
  cp: /^(0[1-9]|[1-4][0-9]|5[0-2])[0-9]{3}$/,
  telefono: /^[6-9][0-9]{8}$/,
  matricula: /^[0-9]{4} ?[BCDFGHJKLMNPRSTVWXYZ]{3}$/i,
  correo: /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i
};

comprobador.addEventListener("input", (e) => {
  const regla = REGLAS[e.target.id];
  if (regla === undefined) {
    return;
  }

  patron.textContent = String(regla);
  const valor = e.target.value.trim();

  if (valor === "") {
    e.target.classList.remove("is-valid", "is-invalid");
    return;
  }

  const correcto = regla.test(valor);
  e.target.classList.toggle("is-valid", correcto);
  e.target.classList.toggle("is-invalid", !correcto);
  console.log(e.target.id, "->", correcto);
});

const texto5 = document.querySelector("#texto5");
const resultado5 = document.querySelector("#resultado5");
const aviso5 = document.querySelector("#aviso5");
const ocultar = document.querySelector("#ocultar");

ocultar.addEventListener("click", () => {
  const telefonos = /[6789][0-9]{8}/g;

  const coincidencias = texto5.value.match(telefonos);
  const total = coincidencias === null ? 0 : coincidencias.length;

  resultado5.textContent = texto5.value.replace(telefonos, "*********");
  aviso5.textContent = `Teléfonos ocultados: ${total}.`;
  console.log("Teléfonos encontrados:", total);
});

// ============================================================
// Ejercicio 6 · Preferencias en cookies
// ============================================================

const TREINTA_DIAS = 60 * 60 * 24 * 30;                      // max-age va en segundos
const formPrefs = document.querySelector("#formPrefs");
const nombre6 = document.querySelector("#nombre6");

// Ya está hecha: crea o cambia UNA cookie (las demás siguen ahí). Es el modelo para escribirlas
function guardarCookie(nombre, valor) {
  document.cookie = `${nombre}=${encodeURIComponent(valor)}; max-age=${TREINTA_DIAS}; path=/; SameSite=Lax`;
}

function leerCookie(nombre) {
  if (!document.cookie) return null;

  const prefijo = `${nombre}=`;
  const parte = document.cookie.split("; ").find((item) => item.startsWith(prefijo));
  if (!parte) return null;

  return decodeURIComponent(parte.slice(prefijo.length));
}

function borrarCookie(nombre) {
  document.cookie = `${nombre}=; max-age=0; path=/; SameSite=Lax`;
}

// Ya está hecha: pone toda la página en tema claro u oscuro (el atributo data-bs-theme de Bootstrap)
function aplicarTema(tema) {
  document.documentElement.setAttribute("data-bs-theme", tema === "oscuro" ? "dark" : "light");
}

function mostrarPreferencias() {
  const nombre = leerCookie("nombre");
  const tema = leerCookie("tema") || "claro";

  aplicarTema(tema);

  const temaClaro = document.querySelector("#temaClaro");
  const temaOscuro = document.querySelector("#temaOscuro");
  if (tema === "oscuro") {
    temaOscuro.checked = true;
  } else {
    temaClaro.checked = true;
  }

  nombre6.value = nombre || "";

  const saludo = document.querySelector("#saludo");
  if (nombre) {
    saludo.textContent = `Hola, ${nombre}. Tu tema es el ${tema}.`;
  } else {
    saludo.textContent = "No hay preferencias guardadas.";
  }

  const verCookies = document.querySelector("#verCookies");
  verCookies.textContent = document.cookie || "(vacío)";
}

formPrefs.addEventListener("submit", (e) => {
  e.preventDefault();

  const valorNombre = nombre6.value.trim();
  if (!valorNombre) {
    nombre6.classList.add("is-invalid");
    return;
  }

  nombre6.classList.remove("is-invalid");
  const temaSeleccionado = document.querySelector("[name='tema']:checked").value;

  guardarCookie("nombre", valorNombre);
  guardarCookie("tema", temaSeleccionado);
  mostrarPreferencias();
});

document.querySelector("#borrarPrefs").addEventListener("click", () => {
  borrarCookie("nombre");
  borrarCookie("tema");
  nombre6.classList.remove("is-invalid");
  formPrefs.reset();
  mostrarPreferencias();
});

// Al cargar la página: lo que haya guardado de la otra vez
mostrarPreferencias();
