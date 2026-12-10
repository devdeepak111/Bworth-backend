const { underBwallet } = require('../models');

exports.addUnderBwallet = async (req, res) => {
  try {
    const underBwalletItem = await underBwallet.create(req.body);
    res.status(201).json(underBwalletItem);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllUnderBwallets = async (req, res) => {
  try {
    const allUnderBwallets = await underBwallet.findAll({attributes: ['id', 'productImage','categoryType']});
    res.json({
      message: "API success",
      data: allUnderBwallets
    });
  } catch (error) {
  console.log('error: ', error);
    res.status(500).send(error.message);
  }
};

exports.getUnderBwalletById = async (req, res) => {
  try {
    // Find the underBwallet by the provided collectionId
    const collection = await underBwallet.findOne({ where: { id: req.query.id } });

    if (!collection) {
      return res.status(404).json({ message: "Under Bwallet not found" });
    }

    // Return the found underBwallet
    res.status(200).json(collection);
  } catch (error) {
    // Handle unexpected errors
    res.status(500).send(error.message);
  }
};
