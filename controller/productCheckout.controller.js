
const { productCheckout, ProductData } = require('../models');


exports.addProductCheckout = async (req, res) => {
  try {
    const { loginId, productId,fullAddress, promoCode, pincode, subtotal, ProductData: productDataArray } = req.body;

    // Save the common data to productCheckout table (only one entry)
  const dd=   await productCheckout.destroy({
    where:{
      loginId,
      productId,
      fullAddress,
      promoCode,
      subtotal,
      pincode
    }
  })
    const addedProductCheckout = await productCheckout.create({
      loginId,
      productId,
      fullAddress,
      promoCode,
      subtotal,
      pincode
    });

    const productDetails = []
    for (let i = 0; i < productDataArray.length; i++) {
      const product = productDataArray[i];
      const d = await ProductData.destroy({
        where :{
          productId: product.productId,
          Size: product.Size,
          loginId,
          confirmation: 'false',
        }
      })
      console.log('d: ', d);
       productDetails.push({
        productId: product.productId,
        productQuantity: product.productQuantity,
        Size: product.Size,
        Colour: product.Colour,
        loginId, // Automatically assigned from req.body.loginId
        price: product.price,
        Weight: product.Weight,
        Length: product.Length,
        Height: product.Height,
        Width: product.Width,
        SKUCode: product.SKUCode,
        confirmation: 'false'
       })
    }

    
    // Save the data to ProductData table
    console.log('productDetails: ', productDetails);
    const addedProductData = await ProductData.bulkCreate(productDetails, { validate: true });

    // Return the response with common data and the array of products
    res.status(201).json({
      message: "API success",
      data: {
        loginId: addedProductCheckout.loginId,
        
        productId:addedProductCheckout.addedProductCheckout,
        fullAddress: addedProductCheckout.fullAddress,
        promoCode: addedProductCheckout.promoCode,
        subtotal: addedProductCheckout.subtotal,
        ProductData: addedProductData // Return all added product data entries
      }
    });
  } catch (error) {
    // Enhanced error logging to capture detailed validation errors
    console.error('Error:', error);
    if (error.errors) {
      // If Sequelize validation error, return specific field error messages
      res.status(400).json({
        message: 'Validation error',
        errors: error.errors.map(err => err.message)  // Extract and return validation error messages
      });
    } else {
      // If other types of errors, return the general error message
      res.status(500).send(error.message);
    }
  }
};



exports.getAllProductCheckouts = async (req, res) => {
  try {
    // Fetch all product checkouts
    const allProductCheckouts = await productCheckout.findAll({
      attributes: ['loginId', 'productId', 'fullAddress', 'promoCode', 'subtotal', 'productQuantity']
    });

    // If no product checkouts are found
    if (!allProductCheckouts || allProductCheckouts.length === 0) {
      return res.status(404).json({ message: "No product checkouts found" });
    }

    // Extract all productIds from the product checkouts
    const productIds = allProductCheckouts.map(product => product.productId);
    console.log('Product IDs:', productIds); // Debugging line

    if (productIds.length === 0) {
      return res.status(404).json({ message: "No products to fetch details for" });
    }

    // Fetch product details for the corresponding productIds
    const productDetailsData = await ProductData.findAll({
      where: { productId: productIds },
      attributes: ['productId', 'productQuantity', 'color', 'size'] // Include required fields
    });
    
    // Check if productDetailsData is returned correctly
    console.log('Product Details Data:', productDetailsData); // Debugging line

    // Create a mapping of productId to product details
    const productDetailsMap = {};
    productDetailsData.forEach(detail => {
      productDetailsMap[detail.productId] = {
        color: detail.color,
        size: detail.size
      };
    });

    // Merge product details with product checkouts
    const checkoutWithDetails = allProductCheckouts.map(product => {
      return {
        loginId: product.loginId,
        productId: product.productId,
        productQuantity: product.productQuantity,
        subtotal: product.subtotal,
        promoCode: product.promoCode,
        fullAddress: product.fullAddress,
        color: productDetailsMap[product.productId]?.color || 'N/A',
        size: productDetailsMap[product.productId]?.size || 'N/A'
      };
    });

    // Send response with merged data
    res.json({
      message: "API success",
      data: checkoutWithDetails
    });
  } catch (error) {
    console.error('Error:', error); // Added error logging
    res.status(500).send(error.message);
  }
};

exports.getProductCheckoutById = async (req, res) => {
  try {
    const { loginId } = req.query;

    // Fetch product checkouts by loginId
    const productCheckouts = await productCheckout.findAll({
      where: { loginId },
      attributes: ['id', 'promoCode', 'subtotal', 'fullAddress', 'loginId', 'createdAt', 'updatedAt']
    });

    // Fetch product data by loginId
    const productDataList = await ProductData.findAll({
      where: { loginId },
      attributes: ['productId', 'productQuantity', 'Size', 'Colour']
    });

    if (!productCheckouts || productCheckouts.length === 0) {
      return res.status(404).json({ message: "Product checkout not found" });
    }

    if (!productDataList || productDataList.length === 0) {
      return res.status(404).json({ message: "Product data not found" });
    }

    const commonData = {
      loginId: productCheckouts[0].loginId,
      fullAddress: productCheckouts[0].fullAddress,
      promoCode: productCheckouts[0].promoCode,
      subtotal: 48000 // Adjust subtotal to your needs
    };

    // Renamed variable to avoid conflict with key 'ProductData'
    const productDetails = productDataList.map(product => ({
      id: 17, // Static ID for demo purposes, adjust as needed
      productId: product.productId,
      productQuantity: product.productQuantity,
      Size: Array.isArray(product.Size) ? product.Size[0] : product.Size,
      Colour: Array.isArray(product.Colour) ? product.Colour[0] : product.Colour,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt
    }));

    res.status(200).json({
      message: "API success",
      data: {
        ...commonData,
        ProductData: productDetails // This is where the modified product data is sent
      }
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteProductCheckout = async (req, res) => {
  try {
    const { loginId } = req.body;

    if (!loginId) {
      return res.status(400).json({
        message: 'Missing required parameter: loginId'
      });
    }

    // Delete all related product data entries
    const deletedProductData = await ProductData.destroy({
      where: {
        loginId
      }
    });

    // Delete the main product checkout entry
    const deletedProductCheckout = await productCheckout.destroy({
      where: {
        loginId
      }
    });

    if (deletedProductData === 0 && deletedProductCheckout === 0) {
      return res.status(404).json({
        message: 'No matching data found to delete'
      });
    }

    res.status(200).json({
      message: 'Data successfully deleted',
      deletedProductDataCount: deletedProductData,
      deletedProductCheckoutCount: deletedProductCheckout
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      message: 'Internal server error',
      error: error.message
    });
  }
};
