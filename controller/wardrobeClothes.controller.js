const { wardrobeClothes } = require('../models');

exports.addwardrobeClothes = async (req, res) => {
  try {
    const addwardrobeClotheslog = await wardrobeClothes.create(req.body);
    res.status(201).json({
      message: 'Wardrobe cloth added successfully',
      data: addwardrobeClotheslog,
    });
  } catch (error) {
    res.status(500).json({ message: 'An error occurred', error: error.message });
  }
};

exports.getAllwardrobeClothes = async (req, res) => {
  try {
    const getwardrobeClotheslog = await wardrobeClothes.findAll();
    res.status(200).json({
      message: 'Fetched all wardrobe clothes successfully',
      data: getwardrobeClotheslog,
    });
  } catch (error) {
    res.status(500).json({ message: 'An error occurred', error: error.message });
  }
};

exports.getwardrobeClothesById = async (req, res) => {
  try {
    const getwardrobeClothesID = await wardrobeClothes.findOne({ where: { loginId: req.query.loginId } });
    if (getwardrobeClothesID) {
      res.status(200).json({
        message: 'Wardrobe cloth fetched successfully',
        data: getwardrobeClothesID,
      });
    } else {
      res.status(404).json({ message: 'Wardrobe cloth not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'An error occurred', error: error.message });
  }
};
