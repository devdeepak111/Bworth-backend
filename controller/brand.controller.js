const { brandMaster } = require('../models');

exports.addBrand = async (req, res) => {
  try {
    const brand = await brandMaster.create(req.body);
    res.status(201).json(brand);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllBrand = async (req, res) => {
  try {
    const brands = await brandMaster.findAll();
    res.json(brands);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
exports.getBrandsById = async (req, res) => {
  try {
    const BrandID = await brandMaster.findOne({ where: { brandId: req.body.brandId } });
    res.status(201).json(BrandID);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
