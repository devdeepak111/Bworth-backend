const { OrderStatus,productCheckout,ProductData } = require('../models');
exports.addOrderStatus = async (req, res) => {
  try {
    const { loginId, orderId, orderStatus } = req.body;

    // 1. Check if a record exists with the same loginId and orderId
    const existingRecord = await OrderStatus.findOne({
      where: { loginId, orderId },
    });

    // 2. If the record exists, update it
    if (existingRecord) {
      existingRecord.orderStatus = orderStatus;
      await existingRecord.save(); // or existingRecord.update({ orderStatus });
      return res.status(200).json({
        success: true,
        message: "OrderStatus updated successfully",
        data: existingRecord,
      });
    }

    // 3. If no record is found, create a new entry
    const newOrderStatus = await OrderStatus.create({ 
      loginId, 
      orderId, 
      orderStatus 
    });
    return res.status(201).json({
      success: true,
      message: "OrderStatus created successfully",
      data: newOrderStatus,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// exports.addOrderStatus = async (req, res) => {
//   try {
//     const newOrderStatus = await OrderStatus.create(req.body);
//     return res.status(201).json({
//       success: true,
//       message: "OrderStatus added successfully",
//       data: newOrderStatus,
//     });
//   } catch (error) {
//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };
exports.getAllOrderStatus = async (req, res) => {
  try {
    const allOrderConfirmations = await OrderStatus.findAll({
      attributes: ['loginId', 'orderId', 'orderStatus']
    });

    if (!allOrderConfirmations || allOrderConfirmations.length === 0) {
      return res.status(404).json({ message: "cart is empty" });
    }

    const resultsWithCheckouts = await Promise.all(
      allOrderConfirmations.map(async (order) => {
        const productCheckouts = await productCheckout.findAll({
          where: {
            loginId: order.loginId,
            orderId: order.orderId
          }
        });
//productData
        const productDatas = await ProductData.findAll({
          where: {
            loginId: order.loginId,
            orderId: order.orderId
          }
        });

//productData
        return {
          ...order.toJSON(),
          productCheckouts,
          productDatas
        };
      })
    );

    res.json({
      message: "API success",
      data: resultsWithCheckouts
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};


exports.getOrderStatus = async (req, res) => {
  try {
    // Destructure from request body
    const { loginId, orderId } = req.body;

    // Fetch matching data from the OrderStatus table
    const orderStatusRecords = await OrderStatus.findAll({
      where: {
        loginId,
        orderId
      }
    });

    return res.status(200).json({
      success: true,
      data: orderStatusRecords
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};