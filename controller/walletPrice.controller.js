const { walletPrice } = require('../models');

exports.addWalletPrice = async (req, res) => {
  try {
    const AddAllWalletPrices = await walletPrice.create(req.body);
    res.status(201).json({
      message: "API success",
      data: AddAllWalletPrices
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllWalletPrices = async (req, res) => {
  try {
    const AllWalletPrices = await walletPrice.findAll();
    res.json({
      message: "API success",
      data: AllWalletPrices
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getWalletPriceById = async (req, res) => {
  try {
    const walletId = await walletPrice.findOne({ where: { loginId: req.query.loginId },attributes: ['id', 'price']  });

    if (!walletId) {
      return res.status(404).json({ message: "Wallet price not found" });
    }

    res.status(200).json({
      message: "API success",
      data: walletId
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
