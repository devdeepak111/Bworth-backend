const { productQuantity, productDetails,ProductData,productCheckout } = require('../models');
exports.addProductQuantity = async (req, res) => {
  try {
    const { productId, loginId, SellingPrice, quantity, Size, Colour } = req.body;

    // Check if the product with the same size and color is already added to the cart for this loginId
    const existingCartItem = await productQuantity.findOne({
      where: {
        productId,
        loginId,
        Size, // Check for the size
        Colour // Check for the color
      }
    });

    if (existingCartItem) {
      // Adjust the quantity based on the input
      const updatedQuantity = existingCartItem.quantity + quantity; // Add the change directly

      // If the updated quantity is less than 1, delete the item from the cart
      if (updatedQuantity < 1) {
        await existingCartItem.destroy();
        return res.status(200).json({
          message: "Product removed from the cart as quantity reached zero."
        });
      }

      // Update the existing item's quantity and subtotal
      const updatedCartItem = await existingCartItem.update({
        quantity: updatedQuantity,
        subtotal: updatedQuantity * SellingPrice
      });

      return res.status(200).json({
        message: `Product quantity updated successfully. New quantity: ${updatedQuantity}`,
        data: updatedCartItem
      });
    }

    // If quantity is negative and product doesn't exist, reject the request
    if (quantity < 1) {
      return res.status(400).json({
        message: "Invalid operation: Cannot decrement quantity for a product not in the cart."
      });
    }

    // Calculate the subtotal for the new item
    const subtotal = SellingPrice * quantity;

    // Add the product data to the cart as a new entry
    const productData = {
      ...req.body,
      subtotal: subtotal
    };

    const addAllProductQuantities = await productQuantity.create(productData);

    res.status(201).json({
      message: "Product added successfully to the cart.",
      data: addAllProductQuantities
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};


// exports.addProductQuantity = async (req, res) => {
//   try {
//     const { productId, loginId, SellingPrice, quantity, Size, Colour } = req.body;

//     // Check if the product with the same size and color is already added to the cart for this loginId
//     const existingCartItem = await productQuantity.findOne({
//       where: {
//         productId,
//         loginId,
//         Size, // Check for the size
//         Colour // Check for the color
//       }
//     });

//     if (existingCartItem) {
//       // Adjust the quantity based on the input
//       const updatedQuantity = existingCartItem.quantity + 1;

//       // If the updated quantity is less than 1, return an error
//       if (updatedQuantity < 1) {
//         return res.status(400).json({
//           message: "Quantity cannot be less than 1."
//         });
//       }

//       // Update the existing item's quantity and subtotal
//       const updatedCartItem = await existingCartItem.update({
//         quantity: updatedQuantity,
//         subtotal: updatedQuantity * SellingPrice
//       });

//       return res.status(200).json({
//         message: `Product quantity updated successfully. New quantity: ${updatedQuantity}`,
//         data: updatedCartItem
//       });
//     }

//     // Calculate the subtotal for the new item
//     const subtotal = SellingPrice * quantity;

//     // Add the product data to the cart as a new entry
//     const productData = {
//       ...req.body,
//       subtotal: subtotal
//     };

//     const addAllProductQuantities = await productQuantity.create(productData);

//     res.status(201).json({
//       message: "Product added successfully to the cart.",
//       data: addAllProductQuantities
//     });
//   } catch (error) {
//     res.status(500).send(error.message);
//   }
// };



// exports.addProductQuantity = async (req, res) => {
//   try {
//     const { productId, loginId, SellingPrice, quantity, Size, Colour } = req.body;

//     // Check if the product with the same size and color is already added to the cart for this loginId
//     const existingCartItem = await productQuantity.findOne({
//       where: {
//         productId,
//         loginId,
//         Size,  // Check for the size
//         Colour  // Check for the color
//       }
//     });

//     if (existingCartItem) {
//       // If the product with the same size and color is already in the cart, return a message
//       return res.status(400).json({
//         message: `Product with productId ${productId}, size ${Size}, and color ${Colour} is already added to the cart by loginId ${loginId}.`
//       });
//     }

//     // Calculate the subtotal
//     const subtotal = SellingPrice * quantity;

//     // Add the product data to the cart
//     const productData = {
//       ...req.body,
//       subtotal: subtotal
//     };

//     const addAllProductQuantities = await productQuantity.create(productData);

//     res.status(201).json({
//       message: "Product added successfully to the cart.",
//       data: addAllProductQuantities
//     });
//   } catch (error) {
//     res.status(500).send(error.message);
//   }
// };

// exports.addProductQuantity = async (req, res) => {
//   try {
//     //  const { price, quantity } = req.body;
//     const { productId, loginId, price, quantity } = req.body;

//     // Check if the product is already added to the cart for this loginId
//     const existingCartItem = await productQuantity.findOne({
//       where: {
//         productId,
//         loginId
//       }
//     });

//     if (existingCartItem) {
//       // If the product is already in the cart, return a message
//       return res.status(400).json({
//         message: `Product with productId ${productId} is already added to the cart by loginId ${loginId}.`
//       });
//     }
//        // Calculate the subtotal
//     const subtotal = price * quantity;
//     const productData = {
//       ...req.body,
//       subtotal: subtotal
//     };
//     const addAllProductQuantities = await productQuantity.create(productData);
//     res.status(201).json({
//       message: "API success",
//       data: addAllProductQuantities
//     });
//   } catch (error) {
//     res.status(500).send(error.message);
//   }
// };

exports.getAllProductQuantities = async (req, res) => {
  try {
    const allProductQuantities = await productQuantity.findAll({attributes: ['id', 'productImage','productName','productDescription','quantity','price','subtotal']});
     if (!allProductQuantities || allProductQuantities.length === 0) {
      return res.status(404).json({ message: "cart is empty" });
    }

    res.json({
      message: "API success",
      data: allProductQuantities
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getProductQuantityById = async (req, res) => {
  try {
    const productQuantities = await productQuantity.findAll({
      where: { loginId: req.query.loginId },
      attributes: ['id','productId' ,'Image1', 'productName', 'productDescription', 'quantity', 'SellingPrice','Size','Colour']
    });

    if (!productQuantities || productQuantities.length === 0) {
      return res.status(404).json({ message: "cart not found" });
    }


    const productIds = productQuantities.map((item)=> item.productId)


    const productDetailsDatas = await productDetails.findAll({
      where: { id: productIds }, // Use the productIds obtained from the favourites query
      attributes: [
        ["id", "productId"],
        'details',
        'SKUCode',
      ]
    });

    // Calculate the overall subtotal
    let overallSubtotal = 0;
    const dataWithoutSubtotal = productQuantities.map(product => {
      overallSubtotal += product.quantity * product.SellingPrice;
      const d = productDetailsDatas.find((t)=> t.dataValues.productId === product.productId)
      const details = d?.details.find((r)=> r.Size === product.Size)
      return {
        id: product.id,
        productId:product.productId,
        Image1: product.Image1,
        productName: product.productName,
        productDescription: product.productDescription,
        quantity: product.quantity,
        SellingPrice: product.SellingPrice,
        Size:product.Size,
        Colour:product.Colour,
        "Weight": details?.Weight || 0,
        "Length": details?.LengthCm || 0,
        "Width": details?.WidthCm || 0,
        "SKUCode": d?.dataValues?.SKUCode || 0,
        "Height": details?.HeightCm || 0,
      };
    });
   
    res.status(200).json({
      message: "API success",
      data: dataWithoutSubtotal,
      subtotal: overallSubtotal // Rename overallSubtotal to subtotal in the response
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteProductQuantity = async (req, res) => {
    try {
        const { loginId, productId } = req.query;
        
        // Add your logic to delete the product quantity based on loginId and productId
        // For example, using a Sequelize model:
        const deletedProductCheckoutData = await productCheckout.destroy({
            where: {
                loginId: loginId,
                productId: productId
            }
        });
      
        const deletedProductData = await ProductData.destroy({
            where: {
                loginId: loginId,
                productId: productId
            }
        });
        const deleted = await productQuantity.destroy({
            where: {
                loginId: loginId,
                productId: productId
            }
        });

        if (deleted) {
            res.status(200).send({ message: 'Product Quantity deleted successfully' });
        } else {
            res.status(404).send({ message: 'Product Quantity not found' });
        }
    } catch (error) {
        res.status(500).send({ message: 'Internal server error', error: error.message });
    }
};