const { letUsKnow } = require('../models');

exports.getAllLetUsKnow = async (req, res) => {
  try {
    const allLetUsKnow = await letUsKnow.findAll({
      attributes: ['id', 'userImage','userName']
    });

    if (!allLetUsKnow || allLetUsKnow.length === 0) {
      return res.status(404).json({ message: "No 'Let Us Know' data found" });
    }

    res.status(200).json({
      message: "API success",
      data: allLetUsKnow
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getLetUsKnowById = async (req, res) => {
  try {
    const letUsKnowId = await letUsKnow.findOne({
      where: { loginId: req.query.loginId },
      attributes: ['id', 'userImage','userName']
    });

    if (!letUsKnowId) {
      return res.status(404).json({ message: "'Let Us Know' data not found" });
    }

    res.status(200).json({
      message: "API success",
      data: letUsKnowId
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.addLetUsKnow = async (req, res) => {
  try {
    const newLetUsKnow = await letUsKnow.create(req.body);

    res.status(201).json({
      message: "'Let Us Know' data added successfully",
      data: newLetUsKnow
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
