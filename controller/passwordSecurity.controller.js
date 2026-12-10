const { passwordSecurity } = require('../models');

exports.getAllPasswordSecurity = async (req, res) => {
  try {
    const allPasswordSecurity = await passwordSecurity.findAll({
      attributes: ['id', 'description']
    });

    if (!allPasswordSecurity || allPasswordSecurity.length === 0) {
      return res.status(404).json({ message: "No password security data found" });
    }

    res.status(200).json({
      message: "API success",
      data: allPasswordSecurity
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getPasswordSecurityById = async (req, res) => {
  try {
    const passwordId = await passwordSecurity.findOne({
      where: { id: req.query.id },
      attributes: ['id', 'description']
    });

    if (!passwordId) {
      return res.status(404).json({ message: "Password security data not found" });
    }

    res.status(200).json({
      message: "API success",
      data: passwordId
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.addPasswordSecurity = async (req, res) => {
  try {
    const newPasswordSecurity = await passwordSecurity.create(req.body);

    res.status(201).json({
      message: "Password security data added successfully",
      data: newPasswordSecurity
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
