const { pickupToken } = require('../models'); // Only pickupToken model is used

// Utility function to generate a unique orderId
function generateOrderId() {
  const randomNum = Math.floor(100000 + Math.random() * 900000); // Generates a 6-digit random number
  return `PBW${randomNum}`;
}
exports.getPickupTokenAdmin = async (req, res) => {
  try {
    const allProductListings = await pickupToken.findAll(
      {
      
      }
      
    );
    console.log('allProductListings: ', allProductListings);
    res.json({
      message: "API success",
      data: allProductListings
    });
  } catch (error) {
  console.log('error: ', error);
    res.status(500).send(error.message);
  }
};

exports.addPickupToken = async (req, res) => {
   try {
    // Destructure loginId from req.body
    const { loginId,warmClothes,bedsheets,anyClothes, totalQuantity,confirmation, weight,coin } = req.body;

    if (!loginId) {
      return res.status(400).json({ message: "loginId is required" });
    }

    // Generate a unique orderId
    const orderId = generateOrderId();

    // Create the new drop token entry
    const newDropToken = await pickupToken.create({ loginId, orderId,warmClothes,bedsheets,anyClothes, totalQuantity,confirmation, weight,coin });

    // Respond with success
    res.status(201).json({
      message: "pickup Token created successfully",
      data: newDropToken
    });
  } catch (error) {
    // Handle errors
    res.status(500).send(error.message);
  }
};

exports.getAllPickupTokens = async (req, res) => {
  try {
    const allDropTokens = await pickupToken.findAll({where: { loginId: req.query.loginId } });

    if (!allDropTokens || allDropTokens.length === 0) {
      return res.status(404).json({ message: "No pickup tokens found" });
    }

    res.json({
      message: "API success",
      data: allDropTokens
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
