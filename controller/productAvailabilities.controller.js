const { productAvailabilities } = require('../models');

exports.getAllProductAvailabilities = async (req, res) => {
  try {
    const allProductListings = await productAvailabilities.findAll();
    console.log('allProductListings: ', allProductListings);

    if (allProductListings.length === 0) {
      // Respond with a no data found message if the array is empty
      res.json({
        message: "No data found",
        
      });
    } else {
      // Respond with the data if it exists
      res.json({
        message: "API success",
        data: allProductListings
      });
    }
  } catch (error) {
    console.log('error: ', error);
    res.status(500).send(error.message);
  }
};

// exports.getAllProductAvailabilities = async (req, res) => {
//   try {
//     const allProductListings = await productAvailabilities.findAll();
//     console.log('allProductListings: ', allProductListings);
//     res.json({
//       message: "API success",
//       data: allProductListings
//     });
//   } catch (error) {
//     console.log('error: ', error);
//     res.status(500).send(error.message);
//   }
// };

exports.addProductAvailability = async (req, res) => {
  try {
    const { productId, availability } = req.body;

    // Check if a product with the given productId exists
    const existingProduct = await productAvailabilities.findOne({ where: { productId } });

    if (existingProduct) {
      // Update the existing product's availability
      existingProduct.availability = availability;
      await existingProduct.save();

      return res.status(200).json({
        message: `API success. Product with productId ${productId} updated successfully.`,
        data: existingProduct
      });
    }

    // If the productId doesn't exist, create a new record
    const newProduct = await productAvailabilities.create({ productId, availability });

    return res.status(201).json({
      message: "API success. New Product Availability added successfully.",
      data: newProduct
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
