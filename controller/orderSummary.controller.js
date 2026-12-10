const { orderSummary } = require('../models');

exports.addOrderSummary = async (req, res) => {
  try {
    const AddAllOrderSummaries = await orderSummary.create(req.body);
    if (!AddAllOrderSummaries) {
      return res.status(204).json({
        message: "No content to add"
      });
    }
    res.status(201).json({
      message: "API success",
      data: AddAllOrderSummaries
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllOrderSummaries = async (req, res) => {
  try {
    const AllOrderSummaries = await orderSummary.findAll();
    if (AllOrderSummaries.length === 0) {
      return res.status(404).json({
        message: "No Order Summaries found"
      });
    }
    res.json({
      message: "API success",
      data: AllOrderSummaries
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getOrderSummaryById = async (req, res) => {
  try {
    console.log("Get Order Summary")
    const order = await orderSummary.findAll({
      where: { loginId: req.query.loginId },
      attributes: ['id', 'confirmation', 'description','orderAmount','orderDate','orderTime','orderImage']
    });

    if (!order) {
      return res.status(404).json({
        message: "Order Summary not found"
      });
    }

    res.status(200).json({
      message: "API success",
      data: order
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
