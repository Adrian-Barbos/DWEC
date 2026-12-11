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
  anotar1("addEventListener: primer manejador");
  console.log("Forma 3: primer manejador");
});

btnListener.addEventListener("click", () => {
  anotar1("addEventListener: segundo manejador");
  console.log("Forma 3: segundo manejador");
});


// btnUnavez
const btnUnaVez = document.querySelector("#btnUnaVez");


btnUnaVez.addEventListener("click", (e) => {
  console.log("target:", e.target);
  console.log("currentTarget:", e.currentTarget);
  anotar1("once: solo responde al primer clic");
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

// ============================================================
// Ejercicio 5 · Comprobador con expresiones regulares
// ============================================================

// ^ y $: la expresión tiene que cubrir el texto entero, no solo un trozo
const REGLAS = {
  dni: /^[0-9]{8}[A-Z]$/i                                     // ya está hecha: es el modelo
  // TODO: cp: cinco cifras y, al principio, una provincia de 01 a 52. Pista: tres posibilidades
  //       entre paréntesis y separadas por | : 0 y una cifra de 1 a 9, de 1 a 4 y cualquier cifra, 5 y de 0 a 2.
  // TODO: telefono: nueve cifras; la primera, 6, 7, 8 o 9.
  // TODO: matricula: cuatro cifras, un espacio opcional (?) y tres consonantes, sin vocales, Ñ ni Q.
  // TODO: correo: algo, una @, algo, un punto y al menos dos letras al final ({2,}, no {2,4}).
  //       Constrúyela por partes y pruébala en regex101.com antes de ponerla aquí.
};

// TODO: delegación otra vez. UN solo manejador del evento input en #comprobador (el input de los campos sube):
//       · el campo es e.target y su expresión, REGLAS[e.target.id];
//       · escribe la expresión en #patron con String();
//       · si el valor (trim) está vacío, quita "is-valid" e "is-invalid" y no sigas;
//       · si no, compruébalo con test() y pon "is-valid" o "is-invalid" (classList.toggle con segundo parámetro).

// TODO: clic en #ocultar, con la expresión /[6789][0-9]{8}/g (la g: todas las coincidencias, no solo la primera):
//       · match() sobre el texto de #texto5 para contar los teléfonos (ojo: devuelve null si no hay ninguno);
//       · replace() para cambiarlos por "*********" y escribir el resultado en #resultado5;
//       · el total en #aviso5: «Teléfonos ocultados: 3.».
//       Después prueba a quitar la g: ¿qué cambia?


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

// TODO: devuelve el valor de la cookie con ese nombre, decodificado con decodeURIComponent(), o null si no está.
//       document.cookie es un texto: "tema=oscuro; nombre=Luc%C3%ADa". Trocéalo con split("; ") y busca con
//       find() el trozo que empieza (startsWith) por `${nombre}=`. El valor es todo lo que va detrás de ese "=":
//       no uses split("="), que se pierde lo que haya detrás de un segundo "=".
function leerCookie(nombre) {

}

// TODO: vuelve a escribir la cookie vacía, con max-age=0 y el mismo path=/.
function borrarCookie(nombre) {

}

// Ya está hecha: pone toda la página en tema claro u oscuro (el atributo data-bs-theme de Bootstrap)
function aplicarTema(tema) {
  document.documentElement.setAttribute("data-bs-theme", tema === "oscuro" ? "dark" : "light");
}

// TODO: lee las cookies "nombre" y "tema" y:
//       · aplica el tema (si no hay cookie, el claro) y marca su botón: #temaClaro o #temaOscuro (checked);
//       · pon el nombre en #nombre6 (o vacía la casilla si no hay);
//       · escribe en #saludo «Hola, Lucía. Tu tema es el oscuro.» o «No hay preferencias guardadas.»;
//       · enseña en #verCookies lo que hay en document.cookie, o «(vacío)».
function mostrarPreferencias() {

}

// TODO: submit de #formPrefs: cancela el envío. Si #nombre6 está vacío (trim), "is-invalid" y no sigas.
//       Si no, guarda las cookies "nombre" y "tema" (el valor del radio marcado: [name='tema']:checked)
//       y llama a mostrarPreferencias().

// TODO: clic en #borrarPrefs: borra las dos cookies, vacía el formulario con reset() y llama a mostrarPreferencias().

// Al cargar la página: lo que haya guardado de la otra vez
mostrarPreferencias();
