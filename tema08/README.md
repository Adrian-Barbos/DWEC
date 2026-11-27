
# Tarea 8 · Formulario de inscripción

**Autor:** Adrián Barbos · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

En esta práctica he realizado un formulario de inscripción para unas jornadas de desarrollo web utilizando HTML, Bootstrap y JavaScript. Para probarlo, se puede abrir desde Visual Studio Code con Live Server y utilizar la consola del navegador (F12).

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="El formulario vacío con mi nombre en la navbar" width="600">

Se muestra el formulario completo con mi nombre en la navbar, los dos fieldset, los botones y la tarjeta del resumen.

### b) Ejercicio 2: el mensaje del navegador

<img src="capturas/b-ej2-navegador.png" alt="El mensaje del navegador sobre un campo" width="600">

El campo del nombre está vacío y el navegador muestra el mensaje «Completa este campo». He utilizado reportValidity() para mostrar el aviso.

Si quitamos el atributo required desde F12, podemos evitar esa comprobación. Por eso también es necesario validar los datos en el servidor.

### c) Ejercicio 3: lo que llega por GET

<img src="capturas/c-ej3-recibido.png" alt="recibido.html con los datos en la URL y en una tabla" width="600">

Los datos del formulario viajan como parámetros en la URL. El segundo correo no aparece porque no tiene el atributo name. No debemos enviar contraseñas por GET porque quedarían visibles en la URL y podrían guardarse en el historial.

### d) Ejercicio 4: los errores, junto a cada campo

![Los errores debajo de cada campo](capturas/d-ej4-errores.png)

Se muestran cinco tipos de errores: nombre demasiado corto (tooShort), correo incorrecto (typeMismatch), teléfono incorrecto (patternMismatch), fecha fuera del rango (rangeUnderflow) y modalidad sin seleccionar (valueMissing).

Los mensajes se obtienen mediante la función mensajeDe().

### e) Ejercicios 5 y 6: eventos y resumen

<img src="capturas/e-ej5-ej6.png" alt="El contador, el nivel, los correos que no coinciden y el resumen" width="600">

El contador muestra 2 de 200 caracteres y el nivel de JavaScript es 8. También aparece el error porque los correos no coinciden y el resumen muestra nueve datos obtenidos mediante FormData.

## Reflexión

Validar con JavaScript permite personalizar los mensajes de error.  
También permite mostrar los errores debajo de cada campo.  
Podemos comprobar los datos mientras el usuario escribe.  
La validación del navegador y de JavaScript se puede modificar desde F12.  
Por eso es necesario comprobar los datos también en el servidor.  
Las funciones flecha no tienen su propio this.  
Por eso utilizamos e.target o la constante form.

## Fuentes

- Temario de DWEC, Tema 8: Formularios.

## Uso de IA

He utilizado ChatGPT como apoyo para resolver dudas, obtener ejemplos de código, corregir errores y revisar el funcionamiento del formulario. También me ha ayudado a redactar el README. He incorporado las correcciones y realizado pruebas en el navegador para comprobar los resultados.
