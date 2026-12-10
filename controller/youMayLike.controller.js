const { youMayLike } = require('../models'); // Assuming the model is named 'youMayLike'

exports.addYouMayLike = async (req, res) => {
  try {
    const newYouMayLikeItem = await youMayLike.create(req.body);
    res.status(201).json({
      message: "Resource added successfully",
      data: newYouMayLikeItem
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllYouMayLikes = async (req, res) => {
  try {
    const allYouMayLikeItems = await youMayLike.findAll({
      attributes: ['id', 'productImage', 'productName', 'productDescription', 'price', 'favourite']
    });
    res.json({
      message: "Resource fetched successfully",
      data: allYouMayLikeItems
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getYouMayLikeById = async (req, res) => {
  try {
    const youMayLikeItem = await youMayLike.findAll({
      where: { id: req.query.id },
      attributes: ['id', 'productImage', 'productName', 'productDescription', 'price', 'favourite']
    });

    if (!youMayLikeItem || youMayLikeItem.length === 0) {
      return res.status(404).json({ message: "Resource not found" });
    }

    res.status(200).json({
      message: "Resource fetched successfully",
      data: youMayLikeItem
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
