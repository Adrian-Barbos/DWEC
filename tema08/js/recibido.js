/*
  Tarea 8 · DWEC · Adrián Barbos
  recibido.html: lee lo que ha llegado por GET y lo pinta en la tabla.
  En una web real esto lo haría el servidor; aquí lo hacemos en el navegador para verlo.
*/

console.log("recibido.js cargado");

// location.search es la parte de la URL desde el ?
console.log("Ha llegado:", location.search);

// URLSearchParams separa los datos en pares nombre y valor
const parametros = new URLSearchParams(location.search);
console.log("nombre =", parametros.get("nombre"));

// Recoger los elementos del HTML
const consulta = document.getElementById("consulta");
const datos = document.getElementById("datos");

// Mostrar los datos de la URL
if (location.search === "") {
  consulta.textContent = "No se ha recibido ningún dato. (nada)";
} else {
  consulta.textContent = location.search;
}

// Recorrer los parámetros y crear las filas de la tabla
for (const [campo, valor] of parametros) {
  const fila = document.createElement("tr");
  const nombreCampo = document.createElement("th");
  const valorCampo = document.createElement("td");

  nombreCampo.textContent = campo;
  valorCampo.textContent = valor;

  fila.appendChild(nombreCampo);
  fila.appendChild(valorCampo);
  datos.appendChild(fila);

  console.log(campo, valor);
}