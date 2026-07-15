class Service {
  constructor(sensorDAO) {
    this.sensorDAO = sensorDAO;
  }

  registrarLectura = async (lectura) => {
    this.validarLectura(lectura);

    const { id, tipo, valor, timestamp } = lectura;

    const alerta = this.generarAlerta(tipo, valor);

    const sensorActualizado = {
      id,
      tipo,
      valor,
      timestamp,
      alerta
    };

    return await this.sensorDAO.guardar(sensorActualizado);
  };

  getAll = async () => {
    const sensores = await this.sensorDAO.listarTodos();

    const sensoresSinAlerta = [];

    for (let i = 0; i < sensores.length; i++) {
      const sensor = sensores[i];

      sensoresSinAlerta.push({
        id: sensor.id,
        tipo: sensor.tipo,
        valor: sensor.valor,
        timestamp: sensor.timestamp
      });
    }

    return sensoresSinAlerta;
  };

  validarLectura = (lectura) => {
    if (!lectura || typeof lectura !== "object") {
      throw new Error("La lectura es obligatoria");
    }

    const { id, tipo, valor, timestamp } = lectura;

    this.validarId(id);

    if (typeof tipo !== "string") {
      throw new Error("El tipo debe ser un texto");
    }

    if (
      tipo !== "TEMPERATURA" &&
      tipo !== "HUMEDAD" &&
      tipo !== "CO2"
    ) {
      throw new Error(
        "El tipo debe ser TEMPERATURA, HUMEDAD o CO2"
      );
    }

    if (typeof valor !== "number") {
      throw new Error("El valor debe ser numérico");
    }

    if (typeof timestamp !== "string") {
      throw new Error("El timestamp debe ser un string");
    }
  };

  validarId = (id) => {
    if (typeof id !== "string") {
      throw new Error("El id debe ser un texto");
    }

    if (id.length !== 8) {
      throw new Error(
        "El id debe tener exactamente 8 caracteres"
      );
    }

    const caracteresValidos =
      "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

    for (let i = 0; i < id.length; i++) {
      if (!caracteresValidos.includes(id[i])) {
        throw new Error(
          "El id debe contener solamente letras y números"
        );
      }
    }
  };

  generarAlerta = (tipo, valor) => {
    if (tipo === "TEMPERATURA" && valor > 35) {
      return "TEMPERATURA alta";
    }

    if (tipo === "HUMEDAD" && valor < 20) {
      return "HUMEDAD baja";
    }

    if (tipo === "CO2" && valor > 1000) {
      return "CO2 alto";
    }

    return null;
  };
}

export default Service;