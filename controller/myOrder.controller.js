const { myOrder, ProductData, productDetails, orderConfirmation,OrderStatus } = require('../models');

exports.addMyOrder = async (req, res) => {
  try {
    const AddAllMyOrders = await myOrder.create(req.body);
    if (!AddAllMyOrders) {
      return res.status(204).json({
        message: "No content to add"
      });
    }
    res.status(201).json({
      message: "API success",
      data: AddAllMyOrders
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllMyOrders = async (req, res) => {
  try {
    const AllMyOrders = await myOrder.findAll();
    if (AllMyOrders.length === 0) {
      return res.status(404).json({
        message: "No My Orders found"
      });
    }
    res.json({
      message: "API success",
      data: AllMyOrders
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};


// exports.getMyOrderById = async (req, res) => {
//   try {

//     const orderConfirmations = await orderConfirmation.findAll({
//       where: { loginId: req.query.loginId },
//       attributes: ['loginId', 'confirmation', 'subtotal','orderId',  "merchantTransactionId",
//         "transitionId",
//         "awb_number",
//         "sc_confirmation_no",
//         "invociePdfUrl"]
//       });
      
    

//     const productDataList = await ProductData.findAll({
//       where: { loginId: req.query.loginId },
//       attributes: [
//         'productId', 
//         'productQuantity', 
//         'size', 
//         'price',
//         'Colour', 
//         'orderId',
//         'createdAt', 
//         'updatedAt'
//       ]
//     });

//     const productIds = productDataList.map((item)=> item.productId)

//     if (productIds.length === 0) {
//       return res.status(404).json({
//         message: "My Order not found"
//       });
//     }


//     const products = await productDetails.findAll({
//       where: { id: productIds }, // Use the productIds obtained from the favourites query
//       attributes: [
//         ["id", "productId"],
//           'SKUCode',
//         'Brand',         'Type',
//         'productName',   'For',
//         'Fit',           'Design',
//         'StyleCode',     'Sleeves',
//         'productLength', 
//        'productDescription',
//         'Image1',        'Image2',
//         'Image3',        'Image4',
//         'Image5',        'Image6',
//         'Image7',        'Materials',
//         'Care',          'Shipment',
//         'COD',           'ReturnPolicy',
//       ]
//     });
//    const productDetailsDatas = products.map((item)=>{
//       delete item.dataValues.id;
//     delete item.dataValues.image1;
//     delete item.dataValues.image2;
//     delete item.dataValues.image3;
//     delete item.dataValues.image4;
//     delete item.dataValues.image5;
//     delete item.dataValues.image6;
//     delete item.dataValues.image7;
//       if(item) {
//         const images = [
//           item.Image1,
//           item.Image2,
//           item.Image3,
//           item.Image4,
//           item.Image5,
//           item.Image6,
//           item.Image7,
//         ].filter(image => image);
//         item.dataValues.images = images;
//       }
//       return item;
//     });


//     const data = [];
//     for (let i = 0; i < orderConfirmations.length; i++) {
//       const element = orderConfirmations[i];

//       const prod = productDataList.filter((item) => item.dataValues.orderId === element.dataValues.orderId)
//       const productPaymentData = [];
//       for (let j = 0; j < prod.length; j++) {
//         const element1 = prod[j];
//         const p = productDetailsDatas.find((product)=> product.dataValues.productId === element1.dataValues.productId)
//         productPaymentData.push({
//           ...element1.dataValues,
//           ...p?.dataValues
//         })
//       }
//       const commonData = {
//         loginId: element?.loginId,
//         confirmation: element?.confirmation,
//         subtotal: element?.subtotal,
//         orderId:element?.orderId,
//         merchantTransactionId: element?.merchantTransactionId,
//         transitionId: element?.transitionId,
//         awb_number: element?.awb_number,
//         sc_confirmation_no: element?.sc_confirmation_no,
//         invociePdfUrl: element?.invociePdfUrl,
//         productPaymentData,
//       };
//       data.push(commonData);
//     }


   

//         // Fetch product details for the corresponding productIds
        





//     res.status(200).json({
//       message: "API success",
//       data,
//     });
//   } catch (error) {
//     res.status(500).send(error.message);
//   }
// };


exports.getMyOrderById = async (req, res) => {
  try {
    // 1. Fetch all order confirmations for the given loginId
    const orderConfirmations = await orderConfirmation.findAll({
      where: { loginId: req.query.loginId },
      attributes: [
        'loginId',
        'confirmation',
        'subtotal',
        'orderId',
        'merchantTransactionId',
        'transitionId',
        'awb_number',
        'sc_confirmation_no',
        'invociePdfUrl'
      ]
    });

    // 2. Fetch product data for the given loginId
    const productDataList = await ProductData.findAll({
      where: { loginId: req.query.loginId },
      attributes: [
        'productId',
        'productQuantity',
        'size',
        'price',
        'Colour',
        'orderId',
        'createdAt',
        'updatedAt'
      ]
    });

    const productIds = productDataList.map(item => item.productId);

    if (productIds.length === 0) {
      return res.status(404).json({
        message: 'My Order not found'
      });
    }

    // 3. Fetch product details for the corresponding productIds
    const products = await productDetails.findAll({
      where: { id: productIds }, 
      attributes: [
        ['id', 'productId'],
        'SKUCode',
        'Brand',
        'Type',
        'productName',
        'For',
        'Fit',
        'Design',
        'StyleCode',
        'Sleeves',
        'productLength',
        'productDescription',
        'Image1',
        'Image2',
        'Image3',
        'Image4',
        'Image5',
        'Image6',
        'Image7',
        'Materials',
        'Care',
        'Shipment',
        'COD',
        'ReturnPolicy'
      ]
    });

    // 4. Map product details and build images array
    const productDetailsDatas = products.map(item => {
      // Remove the original `id` from the dataValues
      delete item.dataValues.id;

      // Also remove image1..image7 from dataValues if you only want to 
      // keep them in the `images` array
      delete item.dataValues.image1;
      delete item.dataValues.image2;
      delete item.dataValues.image3;
      delete item.dataValues.image4;
      delete item.dataValues.image5;
      delete item.dataValues.image6;
      delete item.dataValues.image7;

      // Build the images array
      const images = [
        item.Image1,
        item.Image2,
        item.Image3,
        item.Image4,
        item.Image5,
        item.Image6,
        item.Image7
      ].filter(image => image);

      item.dataValues.images = images;
      return item;
    });

    // 5. For each order confirmation, group the product data and also fetch order status
    const data = [];

    for (let i = 0; i < orderConfirmations.length; i++) {
      const element = orderConfirmations[i];

      // a) Filter product data by the current orderId
      const prod = productDataList.filter(
        item => item.dataValues.orderId === element.dataValues.orderId
      );

      // b) Collect all product info
      const productPaymentData = [];
      for (let j = 0; j < prod.length; j++) {
        const element1 = prod[j];
        const p = productDetailsDatas.find(
          product => product.dataValues.productId === element1.dataValues.productId
        );

        productPaymentData.push({
          ...element1.dataValues,
          ...p?.dataValues
        });
      }

      // c) Fetch the order status from OrderStatus model using loginId and orderId
      const orderStatusData = await OrderStatus.findOne({
        where: {
          loginId: element.loginId,
          orderId: 'BWO' +  element.orderId
        },
        attributes: ['orderStatus'] // or whatever columns you need
      });

      // d) Construct the final object
      const commonData = {
        loginId: element?.loginId,
        confirmation: element?.confirmation,
        subtotal: element?.subtotal,
        orderId: element?.orderId,
        merchantTransactionId: element?.merchantTransactionId,
        transitionId: element?.transitionId,
        awb_number: element?.awb_number,
        sc_confirmation_no: element?.sc_confirmation_no,
        invociePdfUrl: element?.invociePdfUrl,
        productPaymentData,
        // Add the order status
        orderStatus: orderStatusData?.orderStatus || null
      };

      data.push(commonData);
    }

    // 6. Send response
    res.status(200).json({
      message: 'API success',
      data
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};


