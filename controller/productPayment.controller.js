const { productPayment,transactionList, ProductData,productPaymentData, productCheckout,orderConfirmation ,productQuantity,productDetails} = require('../models');
const { v4: uuidv4 } = require('uuid');
const moment = require('moment');

exports.addProductPayment = async (req, res) => {
  try {
    const {
      loginId,
      mrp,
      productDiscount,
      itemTotal,
      handlingCharge,
      deliveryCharge,
      feedingIndiaDonation,
      billTotal,
      orderId,
      payment,
      deliverAddress,
      orderPlaced,
      toPay,
      ProductData: productDataArray
    } = req.body;

    // Track seen product IDs for duplicate checking
    const seenProductIds = new Set();
    const duplicateProductIds = new Set();

    // Check for duplicate product IDs in the input array
    for (const product of productDataArray) {
      if (seenProductIds.has(product.productId)) {
        duplicateProductIds.add(product.productId);
      }
      seenProductIds.add(product.productId);
    }

    if (duplicateProductIds.size > 0) {
      // Return an error response if duplicate product IDs are found
      return res.status(400).json({
        message: "Duplicate product data",
        errors: [{
          field: 'ProductData',
          message: `Multiple entries with the same product ID(s) found: ${Array.from(duplicateProductIds).join(', ')}.`
        }]
      });
    }

    // Check for existing product data for the given loginId and productId
    for (const product of productDataArray) {
      const existingProduct = await productPaymentData.findOne({
        where: {
          loginId,
          productId: product.productId
        }
      });

      if (existingProduct) {
        // Return an error response if product data already exists
        return res.status(400).json({
          message: "Data already stored",
          errors: [{
            field: 'ProductData',
            message: `Product with ID ${product.productId} already exists for login ID ${loginId}.`
          }]
        });
      }
    }

    // Save the common data to productCheckout table (only one entry)
    const addedProductCheckout = await productPayment.create({
      loginId,
      mrp,
      productDiscount,
      itemTotal,
      handlingCharge,
      deliveryCharge,
      feedingIndiaDonation,
      billTotal,
      orderId,
      payment,
      deliverAddress,
      orderPlaced,
      toPay
    });

    // Handle saving multiple entries to ProductData table
    const productDetails = productDataArray.map(product => ({
      productId: product.productId,
      productQuantity: product.productQuantity,
      size: product.size,
      color: product.color,
      loginId // Automatically assigned from req.body.loginId
    }));

    // Save the data to ProductData table
    const addedProductData = await productPaymentData.bulkCreate(productDetails, { validate: true });

    // Return the response with common data and the array of products
    res.status(201).json({
      message: "API success",
      data: {
        loginId: addedProductCheckout.loginId,
        mrp: addedProductCheckout.mrp,
        productDiscount: addedProductCheckout.productDiscount,
        itemTotal: addedProductCheckout.itemTotal,
        handlingCharge: addedProductCheckout.handlingCharge,
        deliveryCharge: addedProductCheckout.deliveryCharge,
        feedingIndiaDonation: addedProductCheckout.feedingIndiaDonation,
        billTotal: addedProductCheckout.billTotal,
        orderId: addedProductCheckout.orderId,
        payment: addedProductCheckout.payment,
        deliverAddress: addedProductCheckout.deliverAddress,
        orderPlaced: addedProductCheckout.orderPlaced,
        toPay: addedProductCheckout.toPay,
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
    const allProductCheckouts = await productPayment.findAll({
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




// exports.getProductPaymentById = async (req, res) => {
//   try {
//     const { loginId } = req.body;

//     const productCheckoutList = await productCheckout.findAll({
//       where: { loginId },
//     });

//     if (!productCheckoutList.length) {
//       return res.status(404).json({ message: 'No checkout data found for the given loginId' });
//     }

//     const allTransactionLists = await transactionList.findAll();
    
//     const generatedOrderId = uuidv4().slice(0, 8);  // Generate order ID
//     const handlingCharge = 0;
//     const deliveryCharge = 0;
//     const feedingIndiaDonation = 10;
//      // Fetch transaction amounts for the given loginId, where 'apply' is 'true' and 'transactionDescription' is 'Cashback Earned'
//     const transactionAmounts = await transactionList.sum('transactionAmount', {
//       where: {
//         loginId,
//         additional: '+',
//     apply:"false",
//         transactionDescription: 'Cashback Earned',  // Only consider 'Cashback Earned' transactions
//       },
//     });
//     console.log("transact--",transactionAmounts);
//     // const 
//     let superCoins = transactionAmounts || 0;
    


//     const productDiscount = 100;
//     const itemTotal = productCheckoutList[0].subtotal;

//   // --- NEW LOGIC FOR ADJUSTING SUPERCOINS IF EXCEEDS ITEM TOTAL ---
//     if (superCoins > itemTotal) {
//       const difference = superCoins - itemTotal;
//       superCoins = itemTotal; // limit superCoins to itemTotal

      
//     }
//     else
//     {
//       superCoins=superCoins;

//     }
//     // ---------------------------------------------------------------

//     const billTotal = handlingCharge  + deliveryCharge+ itemTotal - superCoins ;


//     const formattedDate = moment().format("ddd, DD MMM 'YY, h:mm A");

//     // Step 3: Common data to be sent in the response
//     const commonData = {
//       loginId: productCheckoutList[0].loginId,
//       productDiscount,
//       itemTotal,
//       handlingCharge,
//       deliveryCharge,
//       feedingIndiaDonation,
//       superCoins,
//       billTotal,
//       payment: "paid online",
//       deliverAddress: productCheckoutList[0].fullAddress,
//       orderPlaced: `placed on ${formattedDate}`,
//       toPay: billTotal,
//       orderId: generatedOrderId
//     };
// // Step 4: Update the `orderId` in the `productCheckout` table
//     await productCheckout.update(
//       { orderId: generatedOrderId }, // Set the generated orderId
//       {
//         where: { loginId }, // For the record with this loginId
//       }
//     );
//     await ProductData.update(
//       { orderId: generatedOrderId }, // Set the generated orderId
//       {
//         where: { loginId, confirmation: "false", }, // For the record with this loginId
//       }
//     );
//     // Step 4: Update ProductData with the generated orderId (only for the products with no orderId)
//     const productDataList = await ProductData.findAll({
//       where: { loginId, orderId: null }, // Only fetch records without an orderId
//       // attributes: ['loginId', 'productId', 'productQuantity', 'Size', 'Colour']
//     });

//     const productIds = productDataList.map(product => product.productId);

//     // Update the ProductData table with the generatedOrderId for the selected products
//     await ProductData.update(
//       { orderId: generatedOrderId },
//       {
//         where: {
//           loginId: loginId,
//           productId: productIds,
//           confirmation: "false",
//           orderId: null // Update only records that don't have an orderId
//         }
//       }
//     );
    

//     // Step 5: Fetch only the updated product data with the generatedOrderId
//     const updatedProductData = await ProductData.findAll({
//       where: { loginId, 
//         confirmation: "false"
//         // orderId: generatedOrderId 
//       }, // Fetch only records with the newly generated orderId
//       // attributes: ['loginId', 'productId', 'productQuantity', 'Size', 'Colour']
//     });

//     // Step 6: Fetch product images based on productId
//     const getProductImageById = async (productId) => {
//       const productDetailImage = await productDetails.findOne({
//         where: {id: productId },
//         // attributes: ['Image1','SellingPrice','Mrp']
        
//       });
    
//      return productDetailImage
//     ? { productDetailImage, productImage: productDetailImage.Image1, sellingPrice: productDetailImage.SellingPrice}
//     : { productImage: null, sellingPrice: null , productDetailImage };
// };

// const package_order = {
//   "package_order_weight":0,
//  "package_order_length":0,
//  "package_order_height":0,
//  "package_order_width":0
// }
//     // Step 7: Create productPayData including the fetched product image
//     const productPayData = await Promise.all(
//       updatedProductData.map(async (product) => {
//         // const productImage = await getProductImageById(product.productId);
//         const { productDetailImage, productImage, sellingPrice } = await getProductImageById(product.productId);
//         package_order.package_order_height = package_order.package_order_height + product.Height * product.productQuantity;
//        package_order.package_order_length = package_order.package_order_length + product.Length * product.productQuantity;
//        package_order.package_order_weight = package_order.package_order_weight + product.Weight * product.productQuantity;
//        package_order.package_order_width = package_order.package_order_width + product.Width * product.productQuantity;
//        return {
//           loginId: product.loginId,
//           productId: product.productId,
//           productQuantity: product.productQuantity,
//           SellingPrice: sellingPrice,
//           Size: Array.isArray(product.Size) ? product.Size[0] : product.Size,
//           Colour: Array.isArray(product.Colour) ? product.Colour[0] : product.Colour,
//           productImage, // Add the retrieved productImage here
//           "price": product.Price,
//           "Weight": product.Weight,
//           "Length": product.Length,
//           "Height": product.Height,
//           "Width": product.Width,
//           "SKUCode": product.SKUCode,
//           "Brand":productDetailImage?.Brand,
//           "Type":productDetailImage?.Type,
//           "productName":productDetailImage?.productName,
//           "For":productDetailImage?.for,
//           "Occasion":productDetailImage?.Occasion,
//           "Fabric":product?.Fabric,
//           "Fit":productDetailImage?.Fit,
//           "Design":productDetailImage?.Design,
//           "StyleCode":productDetailImage?.StyleCode,
//           "Sleeves":productDetailImage?.Sleeves,
//           "productLength":productDetailImage?.productLength,
//           "Mrp":productDetailImage?.Mrp
//         };
//       })
//     );
    
//     await productQuantity.destroy({
//       where: {
//         loginId,
//         productId: productIds
//       }
//     });

//     // Step 10: Respond with the appropriate data
//     res.status(200).json({
//       message: "API success",
//       data: {
//         commonData,
//         package_order,
//         productPaymentData: productPayData
//       }
//     });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };


exports.getProductPaymentById = async (req, res) => {
  try {
    const { loginId } = req.body;

    // Fetch product checkout list for the given loginId
    const productCheckoutList = await productCheckout.findAll({
      where: { loginId },
    });

    if (!productCheckoutList.length) {
      return res.status(404).json({ message: 'No checkout data found for the given loginId' });
    }

    const allTransactionLists = await transactionList.findAll();

    // Generate order ID
    const generatedOrderId = uuidv4().slice(0, 8);
    const handlingCharge = 0;
    const deliveryCharge = 0;
    const feedingIndiaDonation = 10;

    // Calculate superCoins based on transaction amounts
    const transactionAmounts = await transactionList.sum('transactionAmount', {
      where: {
        loginId,
        additional: '+',
        apply: "false",
        transactionDescription: 'Cashback Earned',
      },
    });

    let superCoins = transactionAmounts || 0;
    const productDiscount = 100;

    // Adjust superCoins if it exceeds itemTotal
    const itemTotalPlaceholder = productCheckoutList[0].subtotal || 0;
    if (superCoins > itemTotalPlaceholder) {
      superCoins = itemTotalPlaceholder;
    }

    const formattedDate = moment().format("ddd, DD MMM 'YY, h:mm A");

    // Prepare package order details
    const package_order = {
      package_order_weight: 0,
      package_order_length: 0,
      package_order_height: 0,
      package_order_width: 0,
    };

    // Fetch product data and prepare productPayData
    const updatedProductData = await ProductData.findAll({
      where: {
        loginId,
        confirmation: "false",
         apply: "false"  
      },
    });

    const getProductImageById = async (productId) => {
      const productDetailImage = await productDetails.findOne({
        where: { id: productId },
      });

      return productDetailImage
        ? {
            productDetailImage,
            productImage: productDetailImage.Image1,
            sellingPrice: productDetailImage.SellingPrice,
          }
        : { productImage: null, sellingPrice: null, productDetailImage };
    };

    const productPayData = await Promise.all(
      updatedProductData.map(async (product) => {
        const { productDetailImage, productImage, sellingPrice } = await getProductImageById(product.productId);

        package_order.package_order_height += product.Height * product.productQuantity;
        package_order.package_order_length += product.Length * product.productQuantity;
        package_order.package_order_weight += product.Weight * product.productQuantity;
        package_order.package_order_width += product.Width * product.productQuantity;

        return {
          loginId: product.loginId,
          productId: product.productId,
          productQuantity: product.productQuantity,
          SellingPrice: sellingPrice,
          Size: Array.isArray(product.Size) ? product.Size[0] : product.Size,
          Colour: Array.isArray(product.Colour) ? product.Colour[0] : product.Colour,
          productImage,
          Weight: product.Weight,
          Length: product.Length,
          Height: product.Height,
          Width: product.Width,
          SKUCode: product.SKUCode,
          Brand: productDetailImage?.Brand,
          Type: productDetailImage?.Type,
          productName: productDetailImage?.productName,
          Occasion: productDetailImage?.Occasion,
          Fit: productDetailImage?.Fit,
          Design: productDetailImage?.Design,
          StyleCode: productDetailImage?.StyleCode,
          Sleeves: productDetailImage?.Sleeves,
          productLength: productDetailImage?.productLength,
          Mrp: productDetailImage?.Mrp,
        };
      })
    );

    // Calculate itemTotal after productPayData is initialized
    const itemTotal = productPayData.reduce((total, product) => {
      return total + parseFloat(product.SellingPrice) * product.productQuantity;
    }, 0);

    // Calculate billTotal
    const billTotal = handlingCharge + deliveryCharge + itemTotal - superCoins;

    // Prepare common data
    const commonData = {
      loginId: productCheckoutList[0].loginId,
      productDiscount,
      itemTotal,
      handlingCharge,
      deliveryCharge,
      feedingIndiaDonation,
      superCoins,
      billTotal,
      payment: "paid online",
      deliverAddress: productCheckoutList[0].fullAddress,
      orderPlaced: `placed on ${formattedDate}`,
      toPay: billTotal,
      orderId: generatedOrderId,
    };

    // Update productCheckout and ProductData tables
    await productCheckout.update(
      { orderId: generatedOrderId },
      { where: { loginId } }
    );

    await ProductData.update(
      { orderId: generatedOrderId },
      {
        where: {
          loginId,
          confirmation: "false",
          orderId: generatedOrderId,
        },
      }
    );

    // await productQuantity.destroy({
    //   where: {
    //     loginId,
    //     productId: updatedProductData.map((product) => product.productId),
    //   },
    // });

    // Respond with the final data
    res.status(200).json({
      message: "API success",
      data: {
        commonData,
        package_order,
        productPaymentData: productPayData,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


function calculateCashback(amount) {
  let cashback = 0;

  if (amount >= 1000) {
      // Dynamically calculate the cashback as ₹10 for every ₹1000 increment
      let cashbackMultiplier = Math.floor(amount / 1000); // Get the number of ₹1000s
      cashback = cashbackMultiplier * 10; // ₹10 cashback for every ₹1000 increment
  }

  return cashback;
}



