
const { orderDetail } = require('../models'); // Only dropToken model is used



exports.addOrderDetail = async (req, res) => {
  try {
 

    // Create the new drop token entry
    const newDropToken = await orderDetail.create(req.body);

    // Respond with success
    res.status(201).json({
      message: "Drop Token created successfully",
      data: newDropToken
    });
  } catch (error) {
    // Handle errors
    res.status(500).send(error.message);
  }
};

exports.getOrderDetail = async (req, res) => {
  try {
    const allDropTokens = await orderDetail.findOne({where: { loginId: req.query.loginId ,orderId:req.query.orderId} });

    if (!allDropTokens || allDropTokens.length === 0) {
      return res.status(404).json({ message: "No order detail found" });
    }
    
res.status(201).json({
  message: "API success",
  data: allDropTokens
});

    // res.json({
    //   message: "API success",
    //   data: allDropTokens
    // });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
