const { profileSetting, productDetails } = require('../models');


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
        const details =  product.dataValues.details
        let index = details?.findIndex((i)=> i.Size === record['Size']);

        if(index > -1){
          details[index] = {
            Size: record['Size'],
            Colour: record['Colour(*)'].split('/'),
            SellingPrice: record['SELLING PRICE(*PRODUCT)(ITEM)(*SKU)'],
            Mrp: record['M.R.P.(*PRODUCT)(*ITEM)(*SKU)'],
            Weight: record['Weight (g)'],
            LengthCm: record['Length (cm)'],
            HeightCm: record['Height (cm)'],
            WidthCm: record['Width (cm)'],
          }
        } else {
          details.push({
            Size: record['Size'],
            Colour: record['Colour(*)'].split('/'),
            SellingPrice: record['SELLING PRICE(*PRODUCT)(ITEM)(*SKU)'],
            Mrp: record['M.R.P.(*PRODUCT)(*ITEM)(*SKU)'],
            Weight: record['Weight (g)'],
            LengthCm: record['Length (cm)'],
            HeightCm: record['Height (cm)'],
            WidthCm: record['Width (cm)'],
          });
        }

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
          Colour: record['Colour(*)'].split('/'),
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

exports.uploadProduct = async (req, res) => {
  try {
    // Check if the file exists
    if (!req.file) {
      return res.status(400).send('No file uploaded or file type is not supported.');
    }

    const filePath = req.file.path; // Path to the uploaded file
    let excelData;

    try {
      // Try reading the Excel file
      excelData = await readExcelFile(filePath);
    } catch (error) {
      console.error('Error reading the Excel file:', error);
      return res.status(500).send('Failed to read the Excel file. Please ensure the file format is correct.');
    }

    try {
      // Try storing data in the database
      await storeDataInDatabase(excelData);
    } catch (error) {
      console.error('Error storing data in the database:', error);
      return res.status(500).send('Failed to store data in the database. Please check the database connection or data format.');
    }

    return res.status(200).json({
      message: "File uploaded successfully",
    });
  } catch (error) {
    console.error('Unexpected error during file upload:', error);
    res.status(500).send('An unexpected error occurred while uploading the file.');
  }
};

// exports.uploadProduct = async (req, res) => {
//   try {
//     if (!req.file) {
//       return res.status(400).send('No file uploaded or file type is not supported.');
//     }

//     // Process the uploaded XLSX file here
//     const filePath = req.file.path; // Path to the uploaded file
//     const excelData = await readExcelFile(filePath);
//     await storeDataInDatabase(excelData)
//     // Read the XLSX file and store data in the database...

//     return res.status(200).json({
//       message: "File uploaded successfully",
//     });
//   } catch (error) {
//     console.error('Error uploading file:', error);
//     res.status(500).send(error.message);
//   }
// };

exports.addProfileSetting = async (req, res) => {
  try {
      // If a profile image was uploaded, get its path
    if (req.file) {
      req.body.profileImage = req.file.path; // Save the uploaded image path to the profileImage field
    }
    // Check if a profile with the same loginId already exists
    const existingProfile = await profileSetting.findOne({
      where: { loginId: req.body.loginId }
    });

    if (existingProfile) {
      // Update the existing profile with the new data
      await profileSetting.update(req.body, {
        where: { loginId: req.body.loginId }
      });

      return res.status(200).json({
        message: "Profile updated successfully",
        data: await profileSetting.findOne({
          where: { loginId: req.body.loginId }
        })
      });
    }

    // Create a new profile if it does not exist
    const AddAllProfileSettings = await profileSetting.create(req.body);
    if (!AddAllProfileSettings) {
      return res.status(204).json({
        message: "No content to add"
      });
    }

    res.status(201).json({
      message: "Profile created successfully",
      data: AddAllProfileSettings
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// exports.addProfileSetting = async (req, res) => {
//   try {
//      // Check if a profile with the same loginId already exists
//     const existingProfile = await profileSetting.findOne({
//       where: { loginId: req.body.loginId }
//     });

//     if (existingProfile) {
//       return res.status(400).json({
//         message: "User already has a profile"
//       });
//     }
//     const AddAllProfileSettings = await profileSetting.create(req.body);
//     if (!AddAllProfileSettings) {
//       return res.status(204).json({
//         message: "No content to add"
//       });
//     }
//     res.status(201).json({
//       message: "API success",
//       data: AddAllProfileSettings
//     });
//   } catch (error) {
//     res.status(500).send(error.message);
//   }
// };

exports.getAllProfileSettings = async (req, res) => {
  try {
    const AllProfileSettings = await profileSetting.findAll();
    if (AllProfileSettings.length === 0) {
      return res.status(404).json({
        message: "No Profile Settings found"
      });
    }
    res.json({
      message: "API success",
      data: AllProfileSettings
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getProfileSettingById = async (req, res) => {
  try {
    const setting = await profileSetting.findOne({
      where: { loginId: req.query.loginId },
      attributes: ['id','profileImage','firstName', 'lastName','emailAddress','phoneNumber','address']
    });

    if (!setting) {
      return res.status(404).json({
        message: "Profile Setting not found"
      });
    }

    res.status(200).json({
      message: "API success",
      data: setting
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
exports.updateProfileSetting = async (req, res) => {
  try {
    const profile = await profileSetting.findOne({
      where: { loginId: req.body.loginId }
    });

    if (!profile) {
      return res.status(404).json({
        message: "Profile not found"
      });
    }

    // Handle file upload (profile image)
    if (req.file) {
      req.body.profileImage = req.file.filename;  // Add uploaded file to req.body
    }

    // Update profile settings
    await profile.update(req.body);

    res.status(200).json({
      message: "Profile updated successfully",
      data: profile
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// exports.updateProfileSetting = async (req, res) => {
//   try {
//     // Find the profile setting based on loginId
//     const profile = await profileSetting.findOne({
//       where: { loginId: req.body.loginId }
//     });

//     // If profile doesn't exist, return a 404 error
//     if (!profile) {
//       return res.status(404).json({
//         message: "Profile not found"
//       });
//     }

//     // Update the profile with the new data from req.body
//     await profile.update(req.body);

//     res.status(200).json({
//       message: "Profile updated successfully",
//       data: profile
//     });
//   } catch (error) {
//     res.status(500).send(error.message);
//   }
// };

exports.deleteProfileImage = async (req, res) => {
  try {
    // Find the profile setting based on loginId
    const profile = await profileSetting.findOne({
      where: { loginId: req.body.loginId }
    });

    // If the profile doesn't exist, return a 404 error
    if (!profile) {
      return res.status(404).json({
        message: "Profile not found"
      });
    }

    // Set profileImage to null or an empty string
    profile.profileImage = null; // or use "" if you prefer an empty string
    await profile.save();

    res.status(200).json({
      message: "Profile image deleted successfully",
      data: profile
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

