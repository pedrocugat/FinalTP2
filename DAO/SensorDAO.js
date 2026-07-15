class SensorDAO {
  sensores = [];

  guardar = async (sensorNuevo) => {
    const indiceSensor = this.sensores.findIndex(
      (sensor) => sensor.id === sensorNuevo.id
    );

    if (indiceSensor === -1) {
      this.sensores.push(sensorNuevo);
    } else {
      this.sensores[indiceSensor] = sensorNuevo;
    }

    return sensorNuevo;
  };

  listarTodos = async () => {
    return this.sensores;
  };
}

export default SensorDAO;