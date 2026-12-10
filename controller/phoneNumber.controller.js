const { phoneNumber } = require('../models');
exports.addPhoneNumber = async (req, res) => {
  try {
    // Check if the phone number already exists
    const existingPhoneNumber = await phoneNumber.findOne({
      where: { phoneNumber: req.body.phoneNumber },
    });

    // Generate a random 4-digit OTP
    const otp = Math.floor(1000 + Math.random() * 9000); // Generates a 4-digit number

    // If phone number exists, update the OTP
    if (existingPhoneNumber) {
      existingPhoneNumber.otp = otp;
      await existingPhoneNumber.save(); // Save the updated entry

      return res.status(200).json({
        message: 'Phone number already exists. OTP has been updated.',
        data: existingPhoneNumber,
      });
    }

    // If phone number does not exist, create a new one with the generated OTP
    req.body.otp = otp;
    const addPhoneNumberlog = await phoneNumber.create(req.body);

    res.status(201).json({
      message: 'API successful',
      data: addPhoneNumberlog,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// exports.addPhoneNumber = async (req, res) => {
//   try {
//     // Check if the phone number already exists
//     const existingPhoneNumber = await phoneNumber.findOne({
//       where: { phoneNumber: req.body.phoneNumber },
//     });

//     // If phone number exists, return the existing entry
//     if (existingPhoneNumber) {
//       return res.status(200).json({
//         message: 'Phone number already exists',
//         data: existingPhoneNumber,
//       });
//     }

//     // If phone number does not exist, create a new one
//     const addPhoneNumberlog = await phoneNumber.create(req.body);

//     res.status(201).json({
//       message: 'API successful',
//       data: addPhoneNumberlog,
//     });
//   } catch (error) {
//     res.status(500).send(error.message);
//   }
// };


// exports.addPhoneNumber = async (req, res) => {
//   try {
//     const addPhoneNumberlog = await phoneNumber.create(req.body);
//     res.status(201).json({
//       message: 'API successful',
//       data: addPhoneNumberlog,
//     });
//   } catch (error) {
//     res.status(500).send(error.message);
//   }
// };

exports.getAllPhoneNumber = async (req, res) => {
  try {
    const getPhoneNumberlog = await phoneNumber.findAll();
    res.json({
      message: 'API successful',
      data: getPhoneNumberlog,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getPhoneNumberById = async (req, res) => {
  try {
    const getPhoneNumberID = await phoneNumber.findOne({ where: { id: req.query.id } });
    
    if (getPhoneNumberID) {
      res.status(200).json({
        message: 'API successful',
        data: getPhoneNumberID,
      });
    } else {
      res.status(404).json({
        message: 'Phone number not found',
      });
    }
  } catch (error) {
    res.status(500).send(error.message);
  }
};
