const { pickupDrop } = require('../models');

exports.addPickupDrop = async (req, res) => {
  try {
    const addPickupDroplog = await pickupDrop.create(req.body);
    res.status(201).json({
      message: 'Pickup and Drop successfully added',
      data: addPickupDroplog,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllPickupDrop = async (req, res) => {
  try {
    const getPickupDroplog = await pickupDrop.findAll();
    res.status(200).json({
      message: 'Successfully fetched all Pickup and Drop logs',
      data: getPickupDroplog,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getPickupDropById = async (req, res) => {
  try {
    const getPickupDropID = await pickupDrop.findOne({ where: { loginId: req.query.loginId } });
    if (getPickupDropID) {
      res.status(200).json({
        message: 'Pickup and Drop log found',
        data: getPickupDropID,
      });
    } else {
      res.status(404).json({
        message: 'Pickup ID not found',
      });
    }
  } catch (error) {
    res.status(500).send(error.message);
  }
};
