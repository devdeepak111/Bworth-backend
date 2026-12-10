
const { orderTracking ,productPaymentData,productData} = require('../models');

exports.addOrderTracking = async (req, res) => {
  try {
    const addAllOrderTrackings = await orderTracking.create(req.body);
     if (!addAllOrderTrackings || addAllOrderTrackings.length === 0) {
      return res.status(404).json({ message: "Order tracking not found" });
    }
    res.status(201).json({
      message: "API success",
      data: addAllOrderTrackings
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllOrderTrackings = async (req, res) => {
  try {
    const allOrderTrackings = await orderTracking.findAll({
  attributes: ['id', 'orderName', 'description', 'orderNo', 'orderId','orderedOn']
    });
    if (!allOrderTrackings || allOrderTrackings.length === 0) {
      return res.status(404).json({ message: "Order tracking not found" });
    }
    res.json({
      message: "API success",
      data: allOrderTrackings
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getOrderTrackingById = async (req, res) => {
  try {
    const orderTrackingId = await orderTracking.findAll({
      where: { loginId: req.query.loginId },
      attributes: ['loginId', 'orderNo', 'orderId', 'orderedOn']
    });

    if (!orderTrackingId || orderTrackingId.length === 0) {
      return res.status(404).json({ message: "Order tracking not found" });
    }

// Extract loginId from the first order confirmation
    const loginId = orderTrackingId[0].loginId;

    // Fetch product data by loginId
    const productDataList = await productData.findAll({
      where: { loginId },
      attributes: [
        'id', 
        'productId', 
        'productQuantity', 
        'size', 
        'color', 
        'createdAt', 
        'updatedAt'
      ]
    });
 // Check if no product data was found
    if (!productDataList || productDataList.length === 0) {
      return res.status(404).json({ message: "Product data not found" });
    }

    // Map common data from orderConfirmations
    const commonData = {
      loginId: orderTrackingId[0].loginId,
      orderNo: orderTrackingId[0].orderNo,
      orderId: orderTrackingId[0].orderId,
      orderedOn: orderTrackingId[0].orderedOn
    };
    
    // Map product details from productDataList
    const productDetails = productDataList.map(product => ({
      id: product.id,
      productId: product.productId,
      productQuantity: product.productQuantity,
      size: Array.isArray(product.size) ? product.size[0] : product.size,
      color: Array.isArray(product.color) ? product.color[0] : product.color,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt
    }));

    // --------------

   // Respond with success and the combined data
    res.status(200).json({
      message: "API success",
      data: {
        ...commonData,
        productPaymentData: productDetails
      }
    });
   
  } catch (error) {
    res.status(500).send(error.message);
  }
};

