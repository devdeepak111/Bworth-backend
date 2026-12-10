const { productDetails,addFavourite,productAvailabilities,sequelize } = require('../models');
const { Op } = require('sequelize');
const XLSX = require('xlsx');
const moment = require('moment');
// Read the Excel file
const readExcelFile = (filePath) => {
  const workbook = XLSX.readFile(filePath);
  const sheetName = workbook.SheetNames[0]; // Read the first sheet
  const worksheet = workbook.Sheets[sheetName];

  // Convert sheet data to JSON
  const jsonData = XLSX.utils.sheet_to_json(worksheet);
  return jsonData;
};


const storeDataInDatabase = async (data) => {
  try {
    // await sequelize.sync(); // Uncomment to create the table if it doesn't exist
    // Loop over the data and insert into the database
    for (let record of data) {
      const product = await productDetails.findOne({ 
        where: { 
          Brand: record['Brand(*)'],
          Type: record['Type(*)'],
          For: record['For(*)'],
          Occasion: record['Occasion(*)'],
          StyleCode: record['Style code']
        } 
      });

      if (product) {
        console.log('product: ', product.dataValues);

        await product.update({
          details: [
            ...product.dataValues.details,
            {
              Size: record['Size'],
              Colour: record['Colour(*)'].split('/'),
              SellingPrice: record['SELLING PRICE(*PRODUCT)(ITEM)(*SKU)'],
              Mrp: record['M.R.P.(*PRODUCT)(*ITEM)(*SKU)'],
              Weight: record['Weight (g)'],
              LengthCm: record['Length (cm)'],
              HeightCm: record['Height (cm)'],
              WidthCm: record['Width (cm)'],
            }
          ]
        });

        await product.save();
      } else {
        await productDetails.create({
          SKUCode: record['SKU  Code'],
          productName: record['Product Name'], // Corrected field
          Brand: record['Brand(*)'],
          Type: record['Type(*)'],
          For: record['For(*)'],
          Occasion: record['Occasion(*)'],
          Size: record['Size'],
          Colour: record['Colour(*)'],
          Fabric: record['Fabric(*)'],
          Fit: record['Fit(*)'],
          Design: record['Design'],
          StyleCode: record['Style code'],
          Sleeves: record['Sleeves(*)'],
          Length: record['Length(*)'],
          SellingPrice: record['SELLING PRICE(*PRODUCT)(ITEM)(*SKU)'],
          Mrp: record['M.R.P.(*PRODUCT)(*ITEM)(*SKU)'],
          Weight: record['Weight (g)'],
          LengthCm: record['Length (cm)'],
          HeightCm: record['Height (cm)'],
          WidthCm: record['Width (cm)'],
          Image1: record['Image 1'],
          Image2: record['Image 2'],
          Image3: record['Image 3'],
          Image4: record['Image 4'],
          Image5: record['Image 5'],
          Image6: record['Image 6'],
          Image7: record['Image 7'],
          Material: record['Material'], // New field
          Care: record['Care'], // New field
          details: [
            {
              Size: record['Size'],
              Colour: record['Colour(*)'].split('/'),
              SellingPrice: record['SELLING PRICE(*PRODUCT)(ITEM)(*SKU)'],
              Mrp: record['M.R.P.(*PRODUCT)(*ITEM)(*SKU)'],
              Weight: record['Weight (g)'],
              LengthCm: record['Length (cm)'],
              HeightCm: record['Height (cm)'],
              WidthCm: record['Width (cm)'],
            }
          ]
        });
      }
    }
    console.log('Data successfully stored in the database!');
  } catch (error) {
    console.error('Error storing data:', error);
  }
};


exports.addProductDetails = async (req, res) => {
  try {
    const addAllProductDetails = await productDetails.create(req.body);
       if (!addAllProductDetails || addAllProductDetails.length === 0) {
      return res.status(404).json({ message: "cart is empty" });
    }

    res.status(201).json({
      message: "API success",
      data: addAllProductDetails
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAlProductDetails = async (req, res) => {
  try {
    const allProductDetails = await productDetails.findAll({
      attributes: ['id', 'productImage', 'productName', 'productDescription', 'price','favourite'
        // 'color','size','favourite','materialDescription','careDescription','shipmentDate'
      ]
    });
    
      if (!allProductDetails || allProductDetails.length === 0) {
      return res.status(404).json({ message: "cart is empty" });
    }
    res.json({
      message: "API success",
      data: allProductDetails
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
exports.getAllProductDetails = async (req, res) => {
  try {
    const allProductDetails = await productDetails.findAll({
      include: [
        {
          model: productAvailabilities,
          as: 'productAvailabilities', // Ensure this alias matches the association in the model
          attributes: ['availability'],
          required: false
        }
      ]
    });
  console.log('Total products fetched:', allProductDetails.length);
    if (!allProductDetails || allProductDetails.length === 0) {
      return res.status(404).json({ message: "cart is empty" });
      console.log("all length--",allProductDetails.length);
    }

  console.log('Total products fetched:', allProductDetails.length);
    // Map the results to add availability directly to each product object
    const formattedProducts = allProductDetails.map(product => {
      const availability = product.productAvailabilities.length > 0 ? product.productAvailabilities[0].availability : null;

      // Convert to plain object and add availability
      return {
        ...product.toJSON(),
        availability: availability === null ? false : availability
      };
    });
    //  .filter(product => product.availability === false);
   console.log('Formatted Products:', JSON.stringify(formattedProducts, null, 2));
 if (formattedProducts.length === 0) {
      return res.status(404).json({ message: "No available products" });
    }

    res.json({
      message: "API success",
      data: formattedProducts
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};


exports.getProductDetailsById = async (req, res) => {
  try {
    const productDetailsData = await productDetails.findOne({
      where: { id: req.query.productId },
  //      attributes: [ 'id','SKUCode', 
  //   'Brand', 
  //   'Type',
  //   'productName' ,
  //   'For', 
  //   'Occasion', 
  //   'Size', 
  //   'Colour', 
  //   'Fabric', 
  //   'Fit', 
  //   'Design', 
  //   'StyleCode', 
  //   'Sleeves', 
  //   'productLength', 
  //   'SellingPrice', 
  //   'Mrp', 
  //   'Weight', 
  //   'Length', 
  //   'Height', 
  //   'Width', 
  //   'productDescription',
  //   'Image1', 
  //   'Image2', 
  //   'Image3', 
  //   'Image4', 
  //   'Image5', 
  //   'Image6', 
  //   'Image7'
  // ],
    });

    console.log('productDetailsData: ', productDetailsData);
    if (!productDetailsData) {
      return res.status(404).json({ message: "cart details not found" });
    }

    // ------------------------------------
      // const productDataWithFavourites = [].map(product => {
        const product = productDetailsData;
      const productJson = product.toJSON();

      // Combine Image1 to Image7 into a single 'images' array
      const images = [
        productJson.Image1,
        productJson.Image2,
        productJson.Image3,
        productJson.Image4,
        productJson.Image5,
        productJson.Image6,
        productJson.Image7,
      ].filter(image => image); // Filter out null or undefined images

      // Remove the individual image fields
      const {
        id, Image1, Image2, Image3, Image4, Image5, Image6, Image7, // destructuring to exclude these fields
        ...restOfProductData // all other fields
      } = productJson;

      // return {
      //   ...restOfProductData, // Include all other fields
      //    productId: id,
      //   images, 
      // };
    // });
// Get current date
const currentDate = moment();

// Array to hold the dates
const datesArray = [];

// Push the current date and next five dates
for (let i = 0; i < 6; i++) {
  datesArray.push(currentDate.clone().add(i, 'days').format('DD/MM/YYYY'));
}
  
    // ------------------------------------
    res.status(200).json({
      message: "API success",
      data: {
        ...restOfProductData, // Include all other fields
        productId: id,
       images,
       shipping_date: `${datesArray[0]} - ${datesArray[datesArray.length - 1]}`,
       cod_policy:"https://drive.google.com/file/d/1xKy3Sl8twl_ESDzaFy6MLZPYPAlknI3J/preview",
       return_policy:"https://drive.google.com/file/d/1xKy3Sl8twl_ESDzaFy6MLZPYPAlknI3J/preview"
      }
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getProductBrandDataById = async (req, res) => {
  try {
    const { Brand, loginId } = req.query;
    console.log('Brand: ', Brand);

    // Fetch product details by brand
    const productDetailsData = await productDetails.findAll({
      where: { Brand },
      attributes: [
        
        ['id', 'productId'], 
         'SKUCode', 'Brand', 'Type', 'productName', 'For', 'Occasion', 'Size', 
        'Colour', 'Fabric', 'Fit', 'Design', 'StyleCode' ,'Sleeves', 'productLength', 
        'SellingPrice', 'Mrp', 'Weight', 'Length', 'Height', 'Width', 
        'productDescription', 'Image1', 'Image2', 'Image3', 'Image4', 'Image5', 'Image6', 'Image7',
            'Materials',
    'Care',
    'Shipment',
    'COD',
    'ReturnPolicy',
    "details",
      ]
    });

    // Get product IDs for favourite lookup
    const productIds = productDetailsData.map(product => product.id);
    console.log('productIds: ', productIds);
    
    // Fetch favourite data for the products
    const favouriteData = await addFavourite.findAll({
      where: { loginId, productId: productIds },
      attributes: ['productId', 'favourite'],
    });

    // Create a map for favourites to easily access later
    const favouriteMap = favouriteData.reduce((acc, favourite) => {
      acc[favourite.productId] = favourite.favourite;
      return acc;
    }, {});

    // Map product data and add favourite status
    const productDataWithFavourites = productDetailsData.map(product => {
      const productJson = product.toJSON();
      productJson.favourite = favouriteMap[product.id] || false;
      
      // Combine images into an array
      productJson.images = [
        productJson.Image1, productJson.Image2, productJson.Image3,
        productJson.Image4, productJson.Image5, productJson.Image6, productJson.Image7
      ].filter(Boolean);  // Filter out null/undefined images
      
      // Remove individual image keys from the response
      delete productJson.Image1;
      delete productJson.Image2;
      delete productJson.Image3;
      delete productJson.Image4;
      delete productJson.Image5;
      delete productJson.Image6;
      delete productJson.Image7;

      return productJson;
    });

    return res.status(200).json({
      message: "Product data fetched successfully",
      data: productDataWithFavourites
    });

  } catch (error) {
    console.error('Error fetching product data:', error);
    return res.status(500).json({
      message: 'Error fetching product data',
      error: error.message,
    });
  }
};

// exports.getProductBrandDataById = async (req, res) => {
//   try {
//       const { Brand, loginId } = req.query;
//     const productDetailsData = await productDetails.findAll({
//       where: { Brand},
//       attributes: [ 'id','SKUCode', 
//     'Brand', 
//     'Type',
//     'productName' ,
//     'For', 
//     'Occasion', 
//     'Size', 
//     'Colour', 
//     'Fabric', 
//     'Fit', 
//     'Design', 
//     'StyleCode', 
//     'Sleeves', 
//     'productLength', 
//     'SellingPrice', 
//     'Mrp', 
//     'Weight', 
//     'Length', 
//     'Height', 
//     'Width', 
//     'productDescription',
//     'Image1', 
//     'Image2', 
//     'Image3', 
//     'Image4', 
//     'Image5', 
//     'Image6', 
//     'Image7',
//     'Materials',
//     'Care',
//     'Shipment',
//     'COD',
//     'ReturnPolicy'
//   ],
//     });



//       // Get the product IDs from productDetails
//     const productIds = productDetailsData.map(product => product.id);
//     const favouriteData = await addFavourite.findAll({
//       where: { loginId, productId: productIds },
//       attributes: ['productId', 'favourite'],
//     });
//     // Map favourite data by productId for quick lookup
//     const favouriteMap = favouriteData.reduce((acc, favourite) => {
//       acc[favourite.productId] = favourite.favourite;
//       return acc;
//     }, {});
    
//     const productDataWithFavourites = productDetailsData.map(product => {
//       const productJson = product.toJSON();

//       // Combine Image1 to Image7 into a single 'images' array
//       const images = [
//         productJson.Image1,
//         productJson.Image2,
//         productJson.Image3,
//         productJson.Image4,
//         productJson.Image5,
//         productJson.Image6,
//         productJson.Image7,
//       ].filter(image => image); // Filter out null or undefined images

//       // Remove the individual image fields
//       const {
//         id, Image1, Image2, Image3, Image4, Image5, Image6, Image7, // destructuring to exclude these fields
//         ...restOfProductData // all other fields
//       } = productJson;

//       return {
//         ...restOfProductData, // Include all other fields
//          productId: id,
//         images, // Add combined images array to the response
//         favourite: favouriteMap[id] || false, // Default to false if not found
//       };
//     });

//     res.status(200).json({
//       message: 'Product data fetched successfully',
//       data: productDataWithFavourites,
//     });
//   } catch (error) {
//     res.status(500).send(error.message);
//   }
// };

// exports.getProductNewCollectionDataById = async (req, res) => {
//   try {
//     const { Type, loginId } = req.query;

//     // Check if 'Type' is defined
//     if (!Type) {
//       return res.status(400).json({ message: "'Type' parameter is required." });
//     }

//     const productDetailsData = await productDetails.findAll({
//       where: { Type },
//       attributes: [
       
//         ['id', 'productId'], 
//         'SKUCode', 'Brand', 'Type', 'productName', 'For', 'Occasion', 'Size', 
//         'Colour', 'Fabric', 'Fit', 'Design', 'StyleCode', 'Sleeves', 'productLength', 
//         'SellingPrice', 'Mrp', 'Weight', 'Length', 'Height', 'Width', 
//         'productDescription', 'Image1', 'Image2', 'Image3', 'Image4', 'Image5', 'Image6', 'Image7',
//             'Materials',
//     'Care',
//     'Shipment',
//     'COD',
//     'ReturnPolicy',
//     "details",
//       ]
//     });
    
//  // Get the product IDs from productDetails
//     const productIds = productDetailsData.map(product => product.id);
//     const favouriteData = await addFavourite.findAll({
//       where: { loginId, productId: productIds },
//       attributes: ['productId', 'favourite'],
//     });

//     // Map favourite data by productId for quick lookup
//     const favouriteMap = favouriteData.reduce((acc, favourite) => {
//       acc[favourite.productId] = favourite.favourite;
//       return acc;
//     }, {});

//     // Add favourite data and merge images into an array, removing individual image fields
//    const productDataWithFavourites = productDetailsData.map(product => {
//       const productJson = product.toJSON();
//       productJson.favourite = favouriteMap[product.id] || false;
      
//       // Combine images into an array
//       productJson.images = [
//         productJson.Image1, productJson.Image2, productJson.Image3,
//         productJson.Image4, productJson.Image5, productJson.Image6, productJson.Image7
//       ].filter(Boolean);  // Filter out null/undefined images
      
//       // Remove individual image keys from the response
//       delete productJson.Image1;
//       delete productJson.Image2;
//       delete productJson.Image3;
//       delete productJson.Image4;
//       delete productJson.Image5;
//       delete productJson.Image6;
//       delete productJson.Image7;

//       return productJson;
//     });

  
//     return res.status(200).json({
//       message: "Product data fetched successfully",
//       data: productDataWithFavourites
//     });

//   } catch (error) {
//     console.error('Error fetching product data:', error);
//     return res.status(500).json({
//       message: 'Error fetching product data',
//       error: error.message,
//     });
//   }
// };
exports.getProductNewCollectionDataById = async (req, res) => {
  try {
    const { Type, loginId } = req.query;
    console.log('Type:', Type); // Debug log for Type

    if (!Type) {
      return res.status(400).json({ message: "'Type' parameter is required." });
    }

    const productDetailsData = await productDetails.findAll({
      where: { Type },
      attributes: [
        ['id', 'productId'], 
        'SKUCode', 'Brand', 'Type', 'productName', 'For', 'Occasion', 'Size', 
        'Colour', 'Fabric', 'Fit', 'Design', 'StyleCode', 'Sleeves', 'productLength', 
        'SellingPrice', 'Mrp', 'Weight', 'Length', 'Height', 'Width', 
        'productDescription', 'Image1', 'Image2', 'Image3', 'Image4', 'Image5', 'Image6', 'Image7',
        'Materials', 'Care', 'Shipment', 'COD', 'ReturnPolicy', 'details',
      ]
    });
    console.log('Product Details Data:', productDetailsData); // Debug log

    const productIds = productDetailsData.map(product => product.id);
    console.log('Product IDs:', productIds); // Debug log

    const favouriteData = await addFavourite.findAll({
      where: { loginId, productId: productIds },
      attributes: ['productId', 'favourite'],
    });
    console.log('Favourite Data:', favouriteData); // Debug log

    const favouriteMap = favouriteData.reduce((acc, favourite) => {
      acc[favourite.productId] = favourite.favourite;
      return acc;
    }, {});

    const productDataWithFavourites = productDetailsData.map(product => {
      const productJson = product.toJSON();
      productJson.favourite = favouriteMap[product.id] || false;
      
      productJson.images = [
        productJson.Image1, productJson.Image2, productJson.Image3,
        productJson.Image4, productJson.Image5, productJson.Image6, productJson.Image7
      ].filter(Boolean);
      
      delete productJson.Image1;
      delete productJson.Image2;
      delete productJson.Image3;
      delete productJson.Image4;
      delete productJson.Image5;
      delete productJson.Image6;
      delete productJson.Image7;

      return productJson;
    });
    console.log('Product Data With Favourites:', productDataWithFavourites); // Debug log

    return res.status(200).json({
      message: "Product data fetched successfully",
      data: productDataWithFavourites
    });

  } catch (error) {
    console.error('Error fetching product data:', error);
    return res.status(500).json({
      message: 'Error fetching product data',
      error: error.message,
    });
  }
};

exports.getProductUnderBWalletDataById = async (req, res) => {
  try {
       const { For, loginId } = req.query;
   
    const productDetailsData = await productDetails.findAll({
      where: { For},
     attributes: [
     
      ['id', 'productId'], // Aliasing 'id' as 'productId'
        'SKUCode', 'Brand', 'Type', 'productName', 'For', 'Occasion', 'Size', 
        'Colour', 'Fabric', 'Fit', 'Design', 'StyleCode', 'Sleeves', 'productLength', 
        'SellingPrice', 'Mrp', 'Weight', 'Length', 'Height', 'Width', 
        'productDescription', 'Image1', 'Image2', 'Image3', 'Image4', 'Image5', 'Image6', 'Image7',
            'Materials',
    'Care',
    'Shipment',
    'COD',
    'ReturnPolicy',
    "details"
      ]
    });

    // Get the product IDs from productDetails
    const productIds = productDetailsData.map(product => product.id);
    const favouriteData = await addFavourite.findAll({
      where: { loginId, productId: productIds },
      attributes: ['productId', 'favourite'],
    });

    // Map favourite data by productId for quick lookup
    const favouriteMap = favouriteData.reduce((acc, favourite) => {
      acc[favourite.productId] = favourite.favourite;
      return acc;
    }, {});

    // Add favourite data and merge images into an array, removing individual image fields
     const productDataWithFavourites = productDetailsData.map(product => {
      const productJson = product.toJSON();
      productJson.favourite = favouriteMap[product.id] || false;
      
      // Combine images into an array
      productJson.images = [
        productJson.Image1, productJson.Image2, productJson.Image3,
        productJson.Image4, productJson.Image5, productJson.Image6, productJson.Image7
      ].filter(Boolean);  // Filter out null/undefined images
      
      // Remove individual image keys from the response
      delete productJson.Image1;
      delete productJson.Image2;
      delete productJson.Image3;
      delete productJson.Image4;
      delete productJson.Image5;
      delete productJson.Image6;
      delete productJson.Image7;

      return productJson;
    });

    // Group products by StyleCode
    // const groupedByStyleCode = productDataWithFavourites.reduce((acc, product) => {
    //   const { StyleCode } = product;
      
    //   if (!acc[StyleCode]) {
    //     acc[StyleCode] = [];
    //   }
      
    //   acc[StyleCode].push(product);
    //   return acc;
    // }, {});

    return res.status(200).json({
      message: "Product data fetched successfully",
      data: productDataWithFavourites
    });

  } catch (error) {
    console.error('Error fetching product data:', error);
    return res.status(500).json({
      message: 'Error fetching product data',
      error: error.message,
    });
  }
};
 
//     // Get the product IDs from productDetails
//     const productIds = productDetailsData.map(product => product.SKUCode);
  
//     // Find favourites for the products for the given loginId
//     const favouriteData = await addFavourite.findAll({
//       where: { loginId, SKUCode: productIds },
//       attributes: ['SKUCode', 'favourite'],
//     });

//     // Map favourite data by productId for quick lookup
//     const favouriteMap = favouriteData.reduce((acc, favourite) => {
//       acc[favourite.SKUCode] = favourite.favourite;
//       return acc;
//     }, {});

//     // Add favourite data to product details
//     const productDataWithFavourites = productDetailsData.map(product => ({
//       ...product.toJSON(),
//       favourite: favouriteMap[product.SKUCode] || false, // default to false if not found
//     }));

//     res.status(200).json({
//       message: 'Product data fetched successfully',
//       data: productDataWithFavourites,
//     });

//   } catch (error) {
//     res.status(500).send(error.message);
//   }
// };


exports.getProductBestOfferDataById = async (req, res) => {
  try {
        const { For, loginId } = req.query;
    const productDetailsData = await productDetails.findAll({
      where: { For },
     attributes: [
     
      ['id', 'productId'], 
         'SKUCode', 'Brand', 'Type', 'productName', 'For', 'Occasion', 'Size', 
        'Colour', 'Fabric', 'Fit', 'Design', 'StyleCode', 'Sleeves', 'productLength', 
        'SellingPrice', 'Mrp', 'Weight', 'Length', 'Height', 'Width', 
        'productDescription', 'Image1', 'Image2', 'Image3', 'Image4', 'Image5', 'Image6', 'Image7',
            'Materials',
    'Care',
    'Shipment',
    'COD',
    'ReturnPolicy',
    "details",
      ]
    });

   

    // Get the product IDs from productDetails
    const productIds = productDetailsData.map(product => product.id);
    const favouriteData = await addFavourite.findAll({
      where: { loginId, productId: productIds },
      attributes: ['productId', 'favourite'],
    });

    // Map favourite data by productId for quick lookup
    const favouriteMap = favouriteData.reduce((acc, favourite) => {
      acc[favourite.productId] = favourite.favourite;
      return acc;
    }, {});

    // Add favourite data and merge images into an array, removing individual image fields
   const productDataWithFavourites = productDetailsData.map(product => {
      const productJson = product.toJSON();
      productJson.favourite = favouriteMap[product.id] || false;
      
      // Combine images into an array
      productJson.images = [
        productJson.Image1, productJson.Image2, productJson.Image3,
        productJson.Image4, productJson.Image5, productJson.Image6, productJson.Image7
      ].filter(Boolean);  // Filter out null/undefined images
      
      // Remove individual image keys from the response
      delete productJson.Image1;
      delete productJson.Image2;
      delete productJson.Image3;
      delete productJson.Image4;
      delete productJson.Image5;
      delete productJson.Image6;
      delete productJson.Image7;

      return productJson;
    });

    // Group products by StyleCode
    // const groupedByStyleCode = productDataWithFavourites.reduce((acc, product) => {
    //   const { StyleCode } = product;
      
    //   if (!acc[StyleCode]) {
    //     acc[StyleCode] = [];
    //   }
      
    //   acc[StyleCode].push(product);
    //   return acc;
    // }, {});

    return res.status(200).json({
      message: "Product data fetched successfully",
      data: productDataWithFavourites
    });

  } catch (error) {
    console.error('Error fetching product data:', error);
    return res.status(500).json({
      message: 'Error fetching product data',
      error: error.message,
    });
  }
};

// productDetailsController.js

exports.updateFavouriteStatusById = async (req, res) => {
    try {
        const { id, favouriteStatus,favourite } = req.body;

        if (!id) {
            return res.status(400).json({ message: 'ID is required' });
        }

        if (typeof favouriteStatus !== 'boolean') {
            return res.status(400).json({ message: 'favouriteStatus must be a boolean value' });
        }

        // Assuming you're using some ORM like Sequelize or Mongoose
        const product = await productDetails.findByPk(id);

        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        product.favouriteStatus = favouriteStatus;
        product.favourite=favourite;
        await product.save();

        res.status(200).json({ message: 'Favourite status updated successfully', product });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error });
    }
};

exports.deleteProduct = async (req, res) => {

  
  try {
    // Attempt to delete the brand by ID
    const deletedBrand = await productDetails.destroy({
      where: { id:req.query.id}
    });
    
      if (deletedBrand === 0) {
      return res.status(404).json({ message: "No records found to delete" });
    }
    
    res.status(200).json({
      message: "Product deleted successfully",
      data: deletedBrand
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};



