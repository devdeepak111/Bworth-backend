const { homeBanner } = require('../models');
exports.addHomeBanner = async (req, res) => {
    try {
    const brand = await homeBanner.create(req.body);
    res.status(201).json(brand);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
//     try {
//         const { loginId } = req.body;
//         const bannerImage = req.file ? req.file.path : null;

//         if (!bannerImage) {
//             return res.status(400).json({ message: 'Banner image is required' });
//         }

//         // Construct the URL based on the server's base URL
//         const bannerImageUrl = `${req.protocol}://${req.get('host')}/${bannerImage.replace('\\', '/')}`;

//         const newBrand = {
//             loginId,
//             bannerImage: bannerImageUrl
//         };

//         await homeBanner.create(newBrand);

//         res.status(200).json({ message: 'Resource added successfully', imageUrl: bannerImageUrl });
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ message: 'Internal server error' });
//     }
// };

// exports.addHomeBanner = async (req, res) => {
//     try {
//         const { loginId } = req.body;
//         const bannerImage = req.file.path; // Path to the uploaded file

//         if (!bannerImage) {
//             return res.status(400).json({ message: 'Banner image is required' });
//         }

//         // Example brand object with image path
//         const newBrand = {
//           loginId,
//             bannerImage
         
//         };

//         // Save to database or perform other logic
//         await homeBanner.create(newBrand);

//         res.status(200).json({ message: 'Resource added successfully' });
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ message: 'Internal server error' });
//     }
// };

exports.getAllHomeBanners = async (req, res) => {
  try {
    const allHomeBanners = await homeBanner.findAll({  attributes: ['id', 'bannerImage']});
    res.json({
      message: "API success",
      data: allHomeBanners
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getHomeBannerById = async (req, res) => {
  try {
    // Find the homeBanner by the provided bannerId
    const banner = await homeBanner.findOne({ where: { loginId: req.query.loginId }, attributes: ['id', 'bannerImage']});

    if (!banner) {
      return res.status(404).json({ message: "Home Banner not found" });
    }

    // Return the found homeBanner
    res.status(200).json(
      {
      message: "API success",
      data: banner
    });
  } catch (error) {
    // Handle unexpected errors
    res.status(500).send(error.message);
  }
};

exports.deleteHomeBanner = async (req, res) => {

  
  try {
    // Attempt to delete the brand by ID
    const deletedBrand = await homeBanner.destroy({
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



