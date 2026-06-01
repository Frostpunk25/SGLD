// Clases de error personalizadas para la aplicación

export class ErrorAplicacion extends Error {
  public readonly codigoEstado: number;
  public readonly esOperacional: boolean;

  constructor(mensaje: string, codigoEstado: number, esOperacional: boolean = true) {
    super(mensaje);
    this.codigoEstado = codigoEstado;
    this.esOperacional = esOperacional;

    Object.setPrototypeOf(this, ErrorAplicacion.prototype);
    Error.captureStackTrace(this, this.constructor);
  }
}

export class ErrorNoEncontrado extends ErrorAplicacion {
  constructor(mensaje: string) {
    super(mensaje, 404);
  }
}

export class ErrorValidacion extends ErrorAplicacion {
  constructor(mensaje: string) {
    super(mensaje, 400);
  }
}

export class ErrorAutenticacion extends ErrorAplicacion {
  constructor(mensaje: string = 'Autenticación requerida') {
    super(mensaje, 401);
  }
}

export class ErrorAutorizacion extends ErrorAplicacion {
  constructor(mensaje: string = 'Prohibido') {
    super(mensaje, 403);
  }
}

export class ErrorConflicto extends ErrorAplicacion {
  constructor(mensaje: string) {
    super(mensaje, 409);
  }
}
