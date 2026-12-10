const { orderConfirmation,transactionList, ProductData,productQuantity, productDetails, productCheckout } = require('../models');
exports.addOrderConfirmation = async (req, res) => {
  try {
    // Destructure the required parameters from req.body
    const { loginId, confirmation, subtotal,orderId , merchantTransactionId,
      transitionId,
      awb_number,
      sc_confirmation_no,
      superCoins,
      invociePdfUrl } = req.body;

    // Construct the payload to be added to the database
    const orderData = {
      loginId,
      confirmation,
      subtotal,
      orderId,
      merchantTransactionId,
transitionId,
awb_number,
sc_confirmation_no,
invociePdfUrl,
    };

    const allOrderConfirmations = await orderConfirmation.findOne({
      where: { orderId },
    });

    await productQuantity.destroy({
      where: { loginId }
    });
    

    await productCheckout.destroy(
      {
        where: { loginId }, // For the record with this loginId
      }
    );
    await ProductData.update({
      confirmation: "true"
    }, {
      where: { orderId },
    })

    await transactionList.update({
      apply: "true"
    }, {
      where: { loginId },
    })

    
   
    if(allOrderConfirmations) {

      await orderConfirmation.update(orderData, {
        where: { orderId },
      })
    return  res.status(201).json({
        message: "API success",
        data: allOrderConfirmations
      });
    }

console.log("COIM--",superCoins);
    // if(superCoins) {
      await transactionList.create({
        loginId,
        orderId,
      transactionDescription: 'BWC Redeem',
      transactionAmount: superCoins,
      additional: '-',
      apply:"true"
      });
    // }

    await transactionList.create({
      loginId,
      orderId,
    transactionDescription: 'Cashback Earned',
    transactionAmount: calculateCashback(subtotal),
    additional: '+',
    apply:'false'
    });
    // Insert the order data into the database
    const addAllOrderConfirmations = await orderConfirmation.create(orderData);
    


    // Respond with success
    res.status(201).json({
      message: "API success",
      data: addAllOrderConfirmations
    });
  } catch (error) {
    // Handle errors
    res.status(500).send(error.message);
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


exports.getAllOrderConfirmations = async (req, res) => {
  try {
    const allOrderConfirmations = await orderConfirmation.findAll({  attributes: ['id','confirmation','productImage', 'productName', 'productDescription', 'price', 'subtotal']
    });
    if (!allOrderConfirmations || allOrderConfirmations.length === 0) {
      return res.status(404).json({ message: "cart is empty" });
    }

    res.json({
      message: "API success",
      data: allOrderConfirmations
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};


exports.getOrderConfirmationById = async (req, res) => {
  try {
    const orderConfirmations = await orderConfirmation.findAll({
      where: { loginId: req.query.loginId,orderId:req.query.orderId },
      attributes: ['loginId', 'confirmation', 'subtotal','orderId',  "merchantTransactionId",
        "transitionId",
        "awb_number",
        "sc_confirmation_no",
        "invociePdfUrl"]
      });
      console.log('orderConfirmations: ', orderConfirmations);

    if (!orderConfirmations || orderConfirmations.length === 0) {
      return res.status(404).json({ message: "Order Id not found" });
    }

    const loginId = orderConfirmations[0].loginId;

    const productDataList = await ProductData.findAll({
      where: { loginId,
        orderId: req.query.orderId,
        confirmation: "true"
       },
      attributes: [
        'id', 
        'productId', 
        'productQuantity', 
        'size', 
        'Colour', 
        'createdAt', 
        'updatedAt'
      ]
    });

    const productIds = productDataList.map((item)=> item.productId)


    if (!productDataList || productDataList.length === 0) {
      return res.status(404).json({ message: "Product data not found" });
    }

      const commonData = {
        loginId: orderConfirmations[0].loginId,
        confirmation: orderConfirmations[0].confirmation,
        subtotal: orderConfirmations[0].subtotal,
        orderId:orderConfirmations[0].orderId,
        merchantTransactionId: orderConfirmations[0].merchantTransactionId,
        transitionId: orderConfirmations[0].transitionId,
        awb_number: orderConfirmations[0].awb_number,
        sc_confirmation_no: orderConfirmations[0].sc_confirmation_no,
        invociePdfUrl: orderConfirmations[0].invociePdfUrl,
      };

          // Fetch product details for the corresponding productIds
          const productDetailsDatas = await productDetails.findAll({
            where: { id: productIds }, // Use the productIds obtained from the favourites query
            attributes: [
              ["id", "productId"],
                'SKUCode',
              'Brand',         'Type',
              'productName',   'For',
              'Fit',           'Design',
              'StyleCode',     'Sleeves',
              'productLength', 
            'productDescription',
              'Image1',        'Image2',
              'Image3',        'Image4',
              'Image5',        'Image6',
              'Image7',        'Materials',
              'Care',          'Shipment',
              'COD',           'ReturnPolicy',
            ]
          });


        // console.log('productDataList: ', productDataList);
    const productDetail = productDataList.map(product => {
      const productJson = productDetailsDatas.find((i)=> i.dataValues.productId === product.dataValues.productId)
      delete productJson.dataValues.id;
      delete productJson.dataValues.image1;
      delete productJson.dataValues.image2;
      delete productJson.dataValues.image3;
      delete productJson.dataValues.image4;
      delete productJson.dataValues.image5;
      delete productJson.dataValues.image6;
      delete productJson.dataValues.image7;
        if(productJson) {
          const images = [
            productJson.Image1,
            productJson.Image2,
            productJson.Image3,
            productJson.Image4,
            productJson.Image5,
            productJson.Image6,
            productJson.Image7,
          ].filter(image => image);
          productJson.dataValues.images = images;
        }
      const productDa = {
      id: product.id,
      productId: product.productId,
      productQuantity: product.productQuantity,
      size: Array.isArray(product.size) ? product.size[0] : product.size,
      color: Array.isArray(product.color) ? product.color[0] : product.color,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
      ...productJson?.dataValues,
    }
    return productDa;
  });


    res.status(200).json({
      message: "API success",
      data: {
        ...commonData,
        productPaymentData: productDetail
      }
    });
  } catch (error) {

    res.status(500).send(error.message);
  }
};
