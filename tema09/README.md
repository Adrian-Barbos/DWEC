# Tarea 9 · Laboratorio de eventos

**Autor:** Adrián Barbos · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

En esta carpeta hay ejercicios de JavaScript sobre eventos, DOM y cookies. Para verlo, abre la carpeta en VS Code, pulsa Go Live y pruébalo con la consola abierta (F12).

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="La página recién cargada con mi nombre en la navbar" width="600">

Al cargar la página se ven mi nombre, las seis cards y el ejercicio 6 sin preferencias guardadas.

### b) Ejercicios 1 y 2: formas de enganchar un evento y teclado

<img src="capturas/b-ej1-ej2.png" alt="El registro de los cuatro botones y las teclas pulsadas" width="600">

La diferencia entre e.key y e.code es que e.key devuelve el carácter o valor que produce la tecla según el teclado y si usas mayúsculas o Shift (por ejemplo "a", "A" o "Enter"), mientras que e.code indica la posición física de la tecla en el teclado sin importar el idioma ni si tienes Shift pulsado (por ejemplo "KeyQ" o "Digit1"). En la casilla de las cifras, preventDefault() evita que el navegador escriba dentro del campo el carácter de la tecla pulsada, sirviendo para bloquear teclas que no quieras que entren.

### c) Ejercicios 3 y 4: captura, burbujeo y delegación

<img src="capturas/c-ej3-ej4.png" alt="El orden de los manejadores al pulsar en interior y la lista de ideas" width="600">

El orden de las líneas muestra la secuencia en la que ocurren o suben los eventos según el flujo del DOM. e.target es el elemento exacto que recibió el clic y e.currentTarget es el elemento que tiene puesto el addEventListener. Las ideas nuevas funcionan sin manejador propio por delegación de eventos: el listener está en un contenedor padre ya existente y detecta qué elemento hijo se ha pulsado.

### d) Ejercicio 5: expresiones regulares

<img src="capturas/d-ej5-regex.png" alt="Los cinco campos comprobados y el texto con los teléfonos ocultos" width="600">

Cada ejemplo incorrecto falla porque no cumple el formato o patrón exacto que exige la expresión regular (por ejemplo, tiene letras de más, faltan dígitos, sobran espacios o caracteres no permitidos). El símbolo ^ marca el inicio del texto y $ marca el final, para obligar a que toda la cadena encaje de principio a fin y no solo una parte de ella. Si quitas la bandera g (global) al ocultar teléfonos, replace solo reemplazará el primer teléfono que encuentre y dejará los demás sin ocultar.

### e) Ejercicio 6: preferencias en cookies

<img src="capturas/e-ej6-cookies.png" alt="La página en tema oscuro con el saludo leído de las cookies" width="600">

En document.cookie hay un texto con las cookies activas en formato nombre=valor separadas por punto y coma. Al guardar, max-age es su duración en segundos, path=/ indica que vale para toda la web y SameSite=Lax es una medida de seguridad al enviar cookies entre sitios. Para borrarlas, se sobrescriben con el mismo nombre y path=/ poniendo max-age=0.

## Reflexión

La delegación de eventos se apoya en el burbujeo porque el evento sube desde el hijo hasta un contenedor padre, donde un solo listener detecta qué elemento se pulsó; con ello ganas menos listeners, menos memoria y que los elementos nuevos funcionen solos. Validar con una expresión regular en el navegador no basta porque el usuario puede saltarse el JavaScript o manipular la petición y los datos reales deben comprobarse también en el servidor. En una cookie guardaría preferencias no sensibles como el tema visual o el idioma, y nunca guardaría contraseñas, datos bancarios o información sensible sin proteger.

## Fuentes

- Tema 9
- Tema 9 Diapositivas
- Claude
  
## Uso de IA

He usado Claude como apoyo para revisar dudas de código y resolver fallos. Después revisé cada respuesta por mi cuenta, comprobé que funcionara en la práctica y la adapté a lo que pedía el enunciado antes de ponerlo en el código y en el README.
