const { addFavourite } = require('../models');
const { productDetails}= require('../models');
exports.getAllAddFavourites = async (req, res) => {
  try {
    const allProductListings = await addFavourite.findAll(
      {
        attributes : [
          "productId",
"loginId",
"favourite"
        ]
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
exports.getAddFavouriteById = async (req, res) => {
  try {
    // Extract loginId from query parameters
    const { loginId } = req.query;

    // Validate input
    if (!loginId) {
      return res.status(400).json({ message: "loginId is required" });
    }

    // Get the favourite products for the given loginId
    const favourites = await addFavourite.findAll({
      where: {
        loginId: loginId,
      },
      // attributes: ['id', 'favourite', 'skuCode']
    });

    // Check if any favourite products exist
    if (!favourites || favourites.length === 0) {
      return res.status(404).json({ message: "Product listing not found" });
    }

    // Extract the productIds from the favourite products
    const productIds = favourites.map(fav => fav.productId);

    // Fetch product details for the corresponding productIds
    const productDetailsData = await productDetails.findAll({
      where: { id: productIds }, // Use the productIds obtained from the favourites query
      attributes: [
        ["id", "productId"],
          'SKUCode',
        'Brand',         'Type',
        'productName',   'For',
        'Fit',           'Design',
        'StyleCode',     'Sleeves',
        'productLength', 
       'productDescription',
        'Image1',        'Image2',
        'Image3',        'Image4',
        'Image5',        'Image6',
        'Image7',        'Materials',
        'Care',          'Shipment',
        'COD',           'ReturnPolicy',
      ]
    });

    // Merge product details into the favourites array
    const favouritesWithDetails = favourites.map(fav => {
      const productJson = productDetailsData.find((i)=> `${i.dataValues.productId}` === fav.productId)
      delete productJson.dataValues.id;
      delete productJson.dataValues.image1;
      delete productJson.dataValues.image2;
      delete productJson.dataValues.image3;
      delete productJson.dataValues.image4;
      delete productJson.dataValues.image5;
      delete productJson.dataValues.image6;
      delete productJson.dataValues.image7;

      if(productJson) {
        const images = [
          productJson.Image1,
          productJson.Image2,
          productJson.Image3,
          productJson.Image4,
          productJson.Image5,
          productJson.Image6,
          productJson.Image7,
        ].filter(image => image);
        productJson.dataValues.images = images;
      }
      return {
      id: fav.id,
      favourite: fav.favourite,
      productId: fav.productId,
     ...productJson.dataValues
    }
    
  });

    // Respond with the merged favourite and product details
    res.status(200).json({
      message: "API success",
      favourites: favouritesWithDetails
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
exports.addFavourite = async (req, res) => {
  try {
    const { productId, loginId, favourite } = req.body;

    // Check if the product is already added to favorites for this loginId
    const existingFavourite = await addFavourite.findOne({
      where: {
        productId,
        loginId
      }
    });

    if (existingFavourite) {
      // If the product is already in the favorite list, just update the `favourite` field in `productDetails`
      const updatedProduct = await addFavourite.update(
        { favourite }, // Update favourite with the new value
        { where: { productId ,loginId} } // Assuming `id` in productDetails corresponds to productId
      );

      if (updatedProduct[0] === 0) {
        // If no rows were updated, handle it (e.g., productId not found)
        return res.status(404).json({
          message: `Product with productId ${productId} not found in productDetails.`
        });
      }

      return res.status(200).json({
        message: `Product with productId ${productId} already existsand is  updated in productDetails.`,
      });
    }

    // If the product is not in the favorite list, add it to the favourites list
    const addAllProductListings = await addFavourite.create(req.body);

    // const updatedProduct = await productDetails.update(
    //   { favourite }, // Update favourite with the new value
    //   { where: { productId } }
    // );

    // if (updatedProduct[0] === 0) {
    //   return res.status(404).json({
    //     message: `Product with productId ${productId} not found in productDetails.`
    //   });
    // }

    res.status(201).json({
      message: "API success. Favourite added and productDetails updated.",
      data: addAllProductListings
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};


exports.deleteAddFavouritesByLoginId = async (req, res) => {
  try {
    const deleteCount = await addFavourite.destroy({
      where: { loginId:req.query.loginId,productId: req.query.productId }
    });

    if (deleteCount === 0) {
      return res.status(404).json({ message: "No records found to delete" });
    }

    res.status(200).json({
      message: "Favourites deleted successfully",
      deletedCount: deleteCount
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};