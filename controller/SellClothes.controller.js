const { sellClothes } = require('../models');

exports.addSellClothes = async (req, res) => {
  try {
    const AddAllSellClothes = await sellClothes.create(req.body);
    res.status(201).json({
      message: "Sell clothes added successfully",
      data: AddAllSellClothes
    });
  } catch (error) {
    res.status(500).send({ message: "Failed to add sell clothes", error: error.message });
  }
};

exports.getAllSellClothes = async (req, res) => {
  try {
    const AllSellClothes = await sellClothes.findAll();
    res.status(200).json({
      message: "All sell clothes retrieved successfully",
      data: AllSellClothes
    });
  } catch (error) {
    res.status(500).send({ message: "Failed to retrieve sell clothes", error: error.message });
  }
};

exports.SellClothesById = async (req, res) => {
  try {
    // Find the SellClothes by the provided loginId
    const sellerClothes = await sellClothes.findOne({ where: { loginId: req.query.loginId } });

    if (!sellerClothes) {
      return res.status(404).json({ message: "Sell clothes not found" });
    }

    // Return the found SellClothes
    res.status(200).json({
      message: "Sell clothes retrieved successfully",
      data: sellerClothes
    });
  } catch (error) {
    // Handle unexpected errors
    res.status(500).send({ message: "Failed to retrieve sell clothes", error: error.message });
  }
};
