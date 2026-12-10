const { brandAvails } = require('../models');

exports.getAllBrandAvailabilities = async (req, res) => {
  try {
    const allProductListings = await brandAvails.findAll();
    console.log('allProductListings: ', allProductListings);
    res.json({
      message: "API success",
      data: allProductListings
    });
  } catch (error) {
    console.log('error: ', error);
    res.status(500).send(error.message);
  }
};

exports.addBrandAvailability = async (req, res) => {
  try {
    const { brandId,  availability } = req.body;

    // Check if a product with the given productId exists
    const existingProduct = await brandAvails.findOne({ where: { brandId } });

    if (existingProduct) {
      // Update the existing product's availability
      existingProduct.availability = availability;
      await existingProduct.save();

      return res.status(200).json({
        message: `API success. Product with productId ${brandId} updated successfully.`,
        data: existingProduct
      });
    }

    // If the productId doesn't exist, create a new record
    const newProduct = await brandAvails.create({ brandId, availability });

    return res.status(201).json({
      message: "API success. New Brand Availability added successfully.",
      data: newProduct
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
