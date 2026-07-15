class Controller {
  constructor(service) {
    this.service = service;
  }

  registrarLectura = async (req, res) => {
    try {
      const sensor = await this.service.registrarLectura(req.body);

      return res.status(201).send(sensor);
    } catch (error) {
      return res.status(400).send({
        errorMsg: error.message
      });
    }
  };

  getAll = async (req, res) => {
    try {
      const sensores = await this.service.getAll();

      return res.status(200).send(sensores);
    } catch (error) {
      return res.status(400).send({
        errorMsg: error.message
      });
    }
  };
}

export default Controller;