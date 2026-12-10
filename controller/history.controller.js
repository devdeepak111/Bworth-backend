const {
  userOrderHistory,
  usersPaymentHistory,
  walletHistory,
} = require('../models');

exports.addOrderHistory = async (req, res) => {
  try {
    const data = await userOrderHistory.create(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllOrderHistory = async (req, res) => {
  try {
    const orderHistoryData = await userOrderHistory.findAll();
    res.json(orderHistoryData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// exports.addOrderHistory = async (req, res) => {
//   try {
//     const data = await usersPaymentHistory.create(req.body);
//     res.status(201).json(data);
//   } catch (error) {
//     res.status(500).send(error.message);
//   }
// };

exports.getAllOrderHistory = async (req, res) => {
  try {
    const orderHistoryData = await usersPaymentHistory.findAll();
    res.json(orderHistoryData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
exports.addWalletHistory = async (req, res) => {
  try {
    const data = await walletHistory.create(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllWalletHistory = async (req, res) => {
  try {
    const walletHistoryData = await walletHistory.findAll();
    res.json(walletHistoryData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
exports.OrderHistoryById = async (req, res) => {
  try {
    const OrderHistoryID = await userOrderHistory.findOne({ where: { orderId: req.body.orderId } });
    res.status(201).json(OrderHistoryID);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
exports.WalletHistoryById = async (req, res) => {
  try {
    const WalletHistoryID = await walletHistory.findOne({ where: { orderId: req.body.orderId } });
    res.status(201).json(WalletHistoryID);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
