const { dropToken } = require('../models'); // Only dropToken model is used

// Utility function to generate a unique orderId
function generateOrderId() {
  const randomNum = Math.floor(100000 + Math.random() * 900000); // Generates a 6-digit random number
  return `DBW${randomNum}`;
}

exports.addDropToken = async (req, res) => {
  try {
    const { loginId,warmClothes,bedsheets,anyClothes, totalQuantity,confirmation,weight,coin  } = req.body;

    if (!loginId) {
      return res.status(400).json({ message: "loginId is required" });
    }

    const orderId = generateOrderId();

    const newDropToken = await dropToken.create({ loginId, orderId,warmClothes,bedsheets,anyClothes, totalQuantity,confirmation,weight,coin });

    res.status(201).json({
      message: "Drop Token created successfully",
      data: newDropToken
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
exports.getDropTokenAdmin = async (req, res) => {
  try {
    const allProductListings = await dropToken.findAll(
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


exports.getAllDropTokens = async (req, res) => {
  try {
    const allDropTokens = await dropToken.findAll({where: { loginId: req.query.loginId } });

    if (!allDropTokens || allDropTokens.length === 0) {
      return res.status(404).json({ message: "No drop tokens found" });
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
