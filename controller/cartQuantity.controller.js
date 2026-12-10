const { cartQuantity } = require('../models');

exports.addCartQuantity = async (req, res) => {
  try {
    const AddAllcartQuantity = await cartQuantity.create(req.body);
    res.status(201).json(AddAllcartQuantity);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllCartQuantities = async (req, res) => {
  try {
    const AllcartQuantity= await cartQuantity.findAll();
    res.json(AllcartQuantity);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getCartQuantityById = async (req, res) => {
  try {
    // Find the walletPrice by the provided sellerId
    const cartId = await cartQuantity.findOne({ where: { cartId: req.query.cartId } });

    if (!cartId) {
      return res.status(404).json({ message: "Wallet price not found" });
    }

    // Return the found walletPrice
    res.status(200).json(cartId);
  } catch (error) {
    // Handle unexpected errors
    res.status(500).send(error.message);
  }
};
