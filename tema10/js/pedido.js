
export class Pedido {

  // ============================================================
  // Singleton (viene hecho): pida quien lo pida, siempre el mismo pedido
  // ============================================================

  static instancia = null;                     // propiedad de la clase, no de cada pedido

  static obtener() {
    if (Pedido.instancia === null) {
      Pedido.instancia = new Pedido();         // solo la primera vez
    }
    return Pedido.instancia;
  }

  constructor() {
    this.bebidas = [];
    this.observadores = [];                    // las funciones a las que hay que avisar
  }


  // ============================================================
  // Ejercicio 3 · Observador
  // ============================================================

  suscribir(observador) {
    this.observadores.push(observador);
  }

  notificar() {
    this.observadores.forEach((observador) => observador(this));
  }


  // Ya están hechos: los cambios del pedido. Cada uno avisa al terminar
  anadir(bebida) {
    this.bebidas.push(bebida);
    this.notificar();
  }

  quitar(posicion) {
    this.bebidas.splice(posicion, 1);
    this.notificar();
  }

  vaciar() {
    this.bebidas = [];
    this.notificar();
  }

  total() {
    return this.bebidas.reduce((suma, bebida) => suma + bebida.precio(), 0);
  }
}
