# Tarea 10 · Cafetería con patrones

**Autor:** Adrián Barbos · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

En esta carpeta está la práctica de pedidos de cafetería con módulos ES, Factoría, Decorador y Observador. Se prueba abriendo index.html con un servidor local (como Live Server) y añadiendo o quitando bebidas y extras para ver cómo se actualiza todo.

## Capturas

### a) Ejercicio 1: los módulos

<img src="capturas/a-modulos.png" alt="La cafetería con mi nombre y la consola con el error de crearBebida" width="600">

Sale el error ReferenceError: crearBebida is not defined.

Ocurre porque al trabajar con ES Modules (type="module"), lo que se importa o declara dentro de un módulo pertenece solo al ámbito de ese módulo y no se añade al ámbito global (window). Como la consola (F12) se ejecuta en el ámbito global, no ve crearBebida aunque exista en bebidas.js.

### b) Ejercicio 2: mi bebida y mi extra

<img src="capturas/b-especial.png" alt="La carta con mi bebida especial y mi extra, y un pedido con ellas" width="600">

Mi bebida (Especial Adrián) cuesta 1,60 €, que es su precio base y lo que aporta la clase Especial creada por la Factoría.

Con el extra de Caramelo (+0,50 € en la carta), envuelta por el Decorador, cuesta 2,10 € (1,60 € + 0,50 €).

### c) Ejercicio 3: el pedido avisa

<img src="capturas/c-firma.png" alt="El pedido después de quitar una bebida, con mi firma y el registro" width="600">

Al quitar la bebida con su ×, pedido.notificar() avisa a los cuatro observadores suscritos y cada uno actualiza su parte:

pintarPedido: vacía la lista, muestra «El pedido está vacío.» y actualiza el Total a 0,00 €.

pintarContador: cambia la insignia azul de 1 bebida a 0 bebidas.

anotar: añade una nueva línea al Registro de avisos indicando la hora, las bebidas restantes y el nuevo total (0 bebidas, 0,00 €).

firmar: actualiza el texto de mi firma a Te atiende Adrián · 0 bebidas.

## Uso de IA

He usado IA para que me ayude con el README.md y para una duda que he tenido.
