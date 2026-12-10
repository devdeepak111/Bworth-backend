const { productListing } = require('../models');

exports.addProductListing = async (req, res) => {
  try {
    const addAllProductListings = await productListing.create(req.body);
    res.status(201).json({
      message: "API success",
      data: addAllProductListings
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllProductListings = async (req, res) => {
  try {
    const allProductListings = await productListing.findAll({
      attributes: ['id', ['Image1','productImage'], 'productName', 'productDescription',['SellingPrice','price'], 'favourite',['For','categoryType']]
    });
    res.json({
      message: "API success",
      data: allProductListings
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getProductListingById = async (req, res) => {
  try {
    const productId = await productListing.findAll({
      where: { id: req.query.id },
      attributes: ['id', 'productImage', 'productName', 'productDescription','price','favourite','categoryType']
    });

    if (!productId || productId.length === 0) {
      return res.status(404).json({ message: "Product listing not found" });
    }

    res.status(200).json({
      message: "API success",
      data: productId
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
