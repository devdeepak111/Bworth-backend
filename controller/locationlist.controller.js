const { locationList } = require('../models');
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
      const location = await locationList.findOne({
        where: {
          loginId: record['loginId'],
          address: record['address'],
          lat: record['lat'],
          long: record['long'],
          pinCode: record['pinCode']
        }
      });

      if (location) {
        console.log('Location exists:', location.dataValues);

        // Update location details if it already exists
        await location.update({
          address: record['address'],
          lat: record['lat'],
          long: record['long'],
          pinCode: record['pinCode']
        });

        await location.save();
      } else {
        // Create a new location if it does not exist
        await locationList.create({
          loginId: record['loginId'],
          address: record['address'],
          lat: record['lat'],
          long: record['long'],
          pinCode: record['pinCode']
        });
      }
    }
    console.log('Location data successfully stored in the database!');
  } catch (error) {
    console.error('Error storing location data:', error);
  }
};


exports.uploadLocationAvail = async (req, res) => {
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

exports.addLocationList = async (req, res) => {
  try {
    const AddAllLocationList = await locationList.create(req.body);
    res.status(201).json({ message: 'API successful', data: AddAllLocationList });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

exports.getAllLocationList = async (req, res) => {
  try {
    const AllLocationList = await locationList.findAll();
     if (!AllLocationList || AllLocationList.length === 0) {
      return res.status(200).json({ message: "list is empty" });
    }
    res.json({ message: 'API successful', data: AllLocationList });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

exports.locationListById = async (req, res) => {
  try {
    const loginId = req.query.loginId;
    console.log('Address:', loginId);
    const AllLocationListByID = await locationList.findOne({ where: { loginId } });
  if (!AllLocationListByID || AllLocationListByID.length === 0) {
      return res.status(404).json({ message: "list is empty" });
    }
    if (AllLocationListByID) {
      res.status(200).json({ message: 'API successful', data: AllLocationListByID });
    } else {
      res.status(404).json({ message: 'list not found' });
    }
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};
exports.deletedeleteLocationList = async (req, res) => {

  
  try {
    // Attempt to delete the brand by ID
    const deletedBrand = await locationList.destroy({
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



