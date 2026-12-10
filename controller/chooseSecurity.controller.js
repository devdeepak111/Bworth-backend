const { chooseSecurity } = require('../models');

exports.getAllChooseSecurity = async (req, res) => {
  try {
    const allChooseSecurity = await chooseSecurity.findAll({
      attributes: ['id', 'description','subDescription']
    });

    if (!allChooseSecurity || allChooseSecurity.length === 0) {
      return res.status(404).json({ message: "No choose security data found" });
    }

    res.status(200).json({
      message: "API success",
      data: allChooseSecurity
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getChooseSecurityById = async (req, res) => {
  try {
    const chooseSecurityId = await chooseSecurity.findOne({
      where: { id: req.query.id },
      attributes: ['id', 'description','subDescription']
    });

    if (!chooseSecurityId) {
      return res.status(404).json({ message: "Choose security data not found" });
    }

    res.status(200).json({
      message: "API success",
      data: chooseSecurityId
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.addChooseSecurity = async (req, res) => {
  try {
    const newChooseSecurity = await chooseSecurity.create(req.body);

    res.status(201).json({
      message: "Choose security data added successfully",
      data: newChooseSecurity
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
