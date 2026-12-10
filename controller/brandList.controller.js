const { sequelize,brandsList ,brandAvails} = require('../models');
const { Op } = require('sequelize');

exports.getAllBrandsList = async (req, res) => {
  try {
    // Fetch the data with the include to get availability
    const allBrands = await brandsList.findAll({
      attributes: ['id', 'brandImage', 'brandName', 'categoryType'],
      include: [
        {
          model: brandAvails,
          as: 'brandAvails',
          attributes: ['availability'],
          required: false
        }
      ]
    });

    // Map the results to place availability directly on each brand object
    const formattedBrands = allBrands.map(brand => {
      const availability = brand.brandAvails.length > 0 ? brand.brandAvails[0].availability : null;
      return {
        id: brand.id,
        brandImage: brand.brandImage,
        brandName: brand.brandName,
        categoryType: brand.categoryType,
       availability: availability === null ? false : availability
      };
    }) ;
    // .filter(brand => brand.availability === true);
    if (formattedBrands.length === 0) {
      return res.status(404).json({ message: "No available brands" });
    }
    res.json({
      message: "API success",
      data: formattedBrands
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
exports.addBrand = async (req, res) => {
  try {
    const brand = await brandsList.create(req.body);
    res.status(201).json(brand);
  } catch (error) {
    res.status(500).send(error.message);
  }
};


// exports.getAllBrandsList = async (req, res) => {
//   try {
//     const allBrands = await brandsList.findAll({attributes: ['id', 'brandImage','brandName','categoryType']});
//     res.json({
//       message: "API success",
//       data: allBrands
//     });
//   } catch (error) {
//     res.status(500).send(error.message);
//   }
// };


exports.getBrandById = async (req, res) => {
  try {
    // Find the brand by the provided brandId
    const brand = await brandsList.findOne({ where: { loginId: req.query.loginId },attributes: ['id', 'brandImage','brandName','categoryType'] });

    if (!brand) {
      return res.status(404).json({ message: "Brand not found" }, );
    }

    // Return the found brand
    res.status(200).json(
      {
      message: "API success",
      data: brand
    });
  } catch (error) {
    // Handle unexpected errors
    res.status(500).send(error.message);
  }
};

exports.deleteBrand = async (req, res) => {

  
  try {
    // Attempt to delete the brand by ID
    const deletedBrand = await brandsList.destroy({
      where: { id:req.query.id}
    });
    
      if (deletedBrand === 0) {
      return res.status(404).json({ message: "No records found to delete" });
    }
    
    res.status(200).json({
      message: "Brand deleted successfully",
      data: deletedBrand
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};



