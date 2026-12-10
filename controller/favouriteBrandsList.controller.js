const { favouriteBrandsList } = require('../models');

exports.addFavouriteBrand = async (req, res) => {
  try {
    const addedFavouriteBrand = await favouriteBrandsList.create(req.body);
    res.status(201).json(addedFavouriteBrand);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllFavouriteBrandsList = async (req, res) => {
  try {
    const allFavouriteBrands = await favouriteBrandsList.findAll({attributes: ['id', 'brandImage','brandName','categoryType']});
    res.json({
      message: "API success",
      data: allFavouriteBrands
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getFavouriteBrandById = async (req, res) => {
  try {
    const favouriteBrand = await favouriteBrandsList.findOne({ where: { brandId: req.query.brandId } });

    if (!favouriteBrand) {
      return res.status(404).json({ message: "Favourite brand not found" });
    }

    res.status(200).json(favouriteBrand);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
