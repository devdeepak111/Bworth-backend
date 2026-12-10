const { otp ,phoneNumber} = require('../models');

exports.addOtpLogs = async (req, res) => {
  const { loginId, otp: otpCode } = req.body; // Destructure loginId and otp from request body

  try {
    // Check if loginId and otp match in PhoneNumber model
    const phoneNumberRecord = await phoneNumber.findOne({
      where: { id: loginId, otp: otpCode }
    });

    if (!phoneNumberRecord) {
      // If no match found, return an error
      return res.status(400).json({
        message: 'OTP does not match or invalid loginId',
      });
    }

    // Check if an OTP log already exists for this loginId and otpCode
    const existingOtpLog = await otp.findOne({
      where: { loginId: loginId, otp: otpCode }
    });

    if (existingOtpLog) {
      // If the log exists, return a message indicating it's a duplicate
      return res.status(200).json({
        message: 'OTP log already exists for this loginId and otpCode',
      });
    }

    // If no existing log, create the OTP log
    const log = await otp.create(req.body);

    return res.status(201).json({
      message: 'OTP log created successfully',
      data: log,
    });
  } catch (error) {
    // Handle any server errors
    return res.status(500).send(error.message);
  }
};

// exports.addOtpLogs = async (req, res) => {
//   try {
//     const log = await otp.create(req.body);
//     res.status(201).json({
//       message: 'OTP log created successfully',
//       data: log
//     });
//   } catch (error) {
//     res.status(500).send(error.message);
//   }
// };

exports.getAllOtpLog = async (req, res) => {
  try {
    const alllog = await otp.findAll();
    res.status(200).json({
      message: 'Fetched all OTP logs successfully',
      data: alllog
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.OtpById = async (req, res) => {
  try {
    const OtpID = await otp.findOne({ where: { loginId: req.query.loginId } });
    
    if (OtpID) {
      res.status(200).json({
        message: 'OTP found successfully',
        data: OtpID
      });
    } else {
      res.status(404).json({ message: 'OTP not found' });
    }
  } catch (error) {
    res.status(500).send(error.message);
  }
};
