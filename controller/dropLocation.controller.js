const { dropLocation } = require('../models');
const XLSX = require('xlsx');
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
    // Uncomment to sync the table structure if it doesn't already exist
    // await sequelize.sync(); 

    for (let record of data) {
      // Check if the location already exists based on specific unique fields (e.g., `loginId`, `address`)
      const location = await dropLocation.findOne({
        where: {
          loginId: record['loginId'],
          address: record['address'],
          lat: record['lat'],
          long: record['long'],
          pinCode: record['pinCode'],
          vendorId: record['vendorId'],
          vendorName: record['vendorName'],
          phone: record['phone']
        }
      });

      if (location) {
        console.log('Location exists:', location.dataValues);

        // Update location details if it already exists
        await location.update({
          address: record['address'],
          lat: record['lat'],
          long: record['long'],
          pinCode: record['pinCode'],
          vendorId: record['vendorId'],
          vendorName: record['vendorName'],
          phone: record['phone']
        });

        await location.save();
      } else {
        // Create a new location if it does not exist
        await dropLocation.create({
          loginId: record['loginId'],
          address: record['address'],
          lat: record['lat'],
          long: record['long'],
          pinCode: record['pinCode'],
          vendorId: record['vendorId'],
          vendorName: record['vendorName'],
          phone: record['phone']
        });
      }
    }
    console.log('Location data successfully stored in the database!');
  } catch (error) {
    console.error('Error storing location data:', error);
  }
};




exports.uploadDropLocation = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).send('No file uploaded or file type is not supported.');
    }

    // Process the uploaded XLSX file here
    const filePath = req.file.path; // Path to the uploaded file
    const excelData = await readExcelFile(filePath);
    await storeDataInDatabase(excelData)
    // Read the XLSX file and store data in the database...

    return res.status(200).json({
      message: "File uploaded successfully",
    });
  } catch (error) {
    console.error('Error uploading file:', error);
    res.status(500).send(error.message);
  }
};

exports.addDropLocation = async (req, res) => {
  try {
    const newDropLocation = await dropLocation.create(req.body);
    if (newDropLocation) {
      res.status(201).json({
        message: "API successful: Drop Location added successfully.",
        data: newDropLocation
      });
    } else {
      res.status(400).json({ message: "API failed: Drop Location could not be added." });
    }
  } catch (error) {
    res.status(500).send({ message: "API failed: " + error.message });
  }
};



exports.getAllDropLocations = async (req, res) => {
  try {
    const allDropLocations = await dropLocation.findAll();
    if (allDropLocations.length > 0) {
      res.status(200).json({
        message: "API successful: All Drop Locations retrieved successfully.",
        data: allDropLocations
      });
    } else {
      res.status(404).json({ message: "API failed: No Drop Locations found." });
    }
  } catch (error) {
    res.status(500).send({ message: "API failed: " + error.message });
  }
};

exports.dropLocationById = async (req, res) => {
  try {
    const dropLocationById = await dropLocation.findAll({ where: { pinCode: req.query.pinCode },attributes: ['id', 'address','lat','long','vendorName','phone'] });
    if (dropLocationById) {
      res.status(200).json({
        message: "API successful: Drop Location retrieved successfully.",
        data: dropLocationById
      });
    } else {
      res.status(404).json({ message: "API failed: Drop Location not found." });
    }
  } catch (error) {
    res.status(500).send({ message: "API failed: " + error.message });
  }
};

exports.deleteDropLocation = async (req, res) => {

  
  try {
    // Attempt to delete the brand by ID
    const deletedBrand = await dropLocation.destroy({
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

