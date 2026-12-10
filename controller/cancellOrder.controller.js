const { cancelOrder } = require('../models'); // Assuming the cancelOrder model is used


exports.getAllCancelOrders = async (req, res) => {
  try {
    const allBrands = await cancelOrder.findAll();
    res.json({
      message: "API success",
      data: allBrands
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
exports.addCancelOrder = async (req, res) => {
  try {
   
    // Create the new cancel order entry
    const newCancelOrder = await cancelOrder.create(req.body);

    // Respond with success
    res.status(201).json({
      message: "Cancel Order created successfully",
      data: newCancelOrder
    });
  } catch (error) {
    // Handle errors
    res.status(500).send(error.message);
  }
};

exports.getAllCancelOrdersById = async (req, res) => {
  try {
    
    const allCancelOrders = await cancelOrder.findOne({ where: { loginId: req.query.loginId } });

    if (!allCancelOrders || allCancelOrders.length === 0) {
      return res.status(404).json({ message: "No cancel orders found" });
    }

    res.json({
      message: "API success",
      data: allCancelOrders
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
