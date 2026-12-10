const { brandDiscount } = require('../models');

exports.addBrandDiscount = async (req, res) => {
  try {
    const newBrandDiscount = await brandDiscount.create(req.body);
    res.status(201).json({
      success: true,
      message: "Brand discount added successfully",
      data: newBrandDiscount,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getAllBrandDiscount = async (req, res) => {
  try {
    const allBrandDiscounts = await brandDiscount.findAll();
    res.status(200).json({
      success: true,
      message: "Brand discounts fetched successfully",
      data: allBrandDiscounts,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getBrandDiscountById = async (req, res) => {
  try {
    const discount = await brandDiscount.findOne({ where: { brandId: req.query.brandId } });

    if (!discount) {
      return res.status(404).json({
        success: false,
        message: "Brand discount not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Brand discount fetched successfully",
      data: discount,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
