const multer = require('multer');
const profileSettingController = require('../../controller/profileSetting.controller');
var express = require('express');

var router = express.Router();

// Multer storage configuration
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './uploads/profileImages'); // Path to save uploaded files (create this folder if necessary)
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname); // File name will be a timestamp + original name
  }
});


// Multer file filter to accept only image files
const fileFilter = (req, file, cb) => {
  console.log('file.mimetype: ', file.mimetype);
  if (file.mimetype === 'image/jpg' || file.mimetype === 'image/png') {
    cb(null, true); // Accept file
  } else {
    cb(null, false); // Reject file
  }
};
// Multer middleware for handling profile image uploads
const upload = multer({
  storage: storage,
  limits: { fileSize: 1024 * 1024 * 50 }, // Limit file size to 5MB
  fileFilter: fileFilter
});

const fileFilter1 = (req, file, cb) => {
  console.log('file.mimetype: ', file.mimetype);
  // Check the file type
  if (file.mimetype === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet') {
    cb(null, true); // Accept file
  } else {
    cb(null, false); // Reject file
  }
};

const storage1 = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './uploads/xlsx'); // Ensure this folder exists
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname); // File name will be a timestamp + original name
  }
});

// Multer middleware for handling XLSX file uploads
const upload1 = multer({
  storage: storage1,
  limits: { fileSize: 1024 * 1024 * 50 }, // Limit file size to 5MB
  fileFilter: fileFilter1
});


router.get('/getProfileSettings', profileSettingController.getAllProfileSettings);
/**
 * @swagger
 * /api/bworth/getProfileSettings:
 *   get:
 *      description: Used to get all Profile Settings
 *      tags:
 *          - Application
 *      responses:
 *          '200':
 *              description: Resource fetched successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */
router.get('/getProfileSettingById', profileSettingController.getProfileSettingById);
/**
 * @swagger
 * /api/bworth/getProfileSettingById:
 *   get:
 *      description: Use to get Profile Setting detail by loginId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: loginId
 *            description: Token number to get Profile Setting detail
 *            required: true
 *            schema:
 *              type: BIGINT
 *              minLength: 1
 *              maxLength: 10000
 *              example: 36
 *      responses:
 *          '200':
 *              description: Resource fetched successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

router.post('/uploadProduct', upload1.single('file'), profileSettingController.uploadProduct);
/**
 * @swagger
 * /api/bworth/uploadProduct:
 *   post:
 *      description: Use to upload a new product using an XLSX file
 *      tags:
 *          - Application
 *      parameters:
 *          - in: formData
 *            name: file
 *            description: The XLSX file containing product data
 *            required: true
 *            type: file
 *            format: binary
 *      responses:
 *          '200':
 *              description: File uploaded successfully
 *          '400':
 *              description: Bad request, file type is not supported or no file uploaded
 *          '500':
 *              description: Internal server error
 */



router.post('/addProfileSetting',upload.single('profileImage'), profileSettingController.addProfileSetting);
/**
 * @swagger
 * /api/bworth/addProfileSetting:
 *   post:
 *      description: Use to add a new Profile Setting
 *      tags:
 *          - Application
 *      parameters:
 *          - in: formData
 *            name: loginId
 *            description: User's login ID
 *            required: true
 *            type: integer
 *            format: int64
 *            example: 1
 *          - in: formData
 *            name: profileImage
 *            description: Profile image file
 *            required: true
 *            type: file
 *          - in: formData
 *            name: firstName
 *            description: User's first name
 *            required: true
 *            type: string
 *            example: "Deepak"
 *          - in: formData
 *            name: lastName
 *            description: User's last name
 *            required: true
 *            type: string
 *            example: "Singh"
 *          - in: formData
 *            name: emailAddress
 *            description: User's email address
 *            required: true
 *            type: string
 *            example: "deepak123@gmail.com"
 *          - in: formData
 *            name: phoneNumber
 *            description: User's phone number
 *            required: true
 *            type: integer
 *            format: int64
 *            example: 6395011041
 *          - in: formData
 *            name: address
 *            description: User's address
 *            required: true
 *            type: string
 *            example: "Adarsh nagar"
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */


router.put('/updateProfileSetting', upload.single('profileImage'),  profileSettingController.updateProfileSetting);
/**
 * @swagger
 * /api/bworth/updateProfileSetting:
 *   put:
 *      description: Use to update an existing Profile Setting based on loginId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: formData
 *            name: loginId
 *            description: User's login ID
 *            required: true
 *            type: integer
 *            format: int64
 *            example: 1
 *          - in: formData
 *            name: profileImage
 *            description: Profile image file
 *            required: false  // Change to true if the image is mandatory
 *            type: file
 *          - in: formData
 *            name: firstName
 *            description: User's first name
 *            required: false  // Change to true if this field is mandatory
 *            type: string
 *            example: "Deepak"
 *          - in: formData
 *            name: lastName
 *            description: User's last name
 *            required: false  // Change to true if this field is mandatory
 *            type: string
 *            example: "Singh"
 *          - in: formData
 *            name: emailAddress
 *            description: User's email address
 *            required: false  // Change to true if this field is mandatory
 *            type: string
 *            example: "deepak123@gmail.com"
 *          - in: formData
 *            name: phoneNumber
 *            description: User's phone number
 *            required: false  // Change to true if this field is mandatory
 *            type: integer
 *            format: int64
 *            example: 6395011041
 *          - in: formData
 *            name: address
 *            description: User's address
 *            required: false  // Change to true if this field is mandatory
 *            type: string
 *            example: "Adarsh nagar"
 *      responses:
 *          '200':
 *              description: Profile updated successfully
 *          '404':
 *              description: Profile not found
 *          '500':
 *              description: Internal server error
 */

router.delete('/deleteProfileImage', profileSettingController.deleteProfileImage);

/**
 * @swagger
 * /api/bworth/deleteProfileImage:
 *   delete:
 *      description: Use to delete a Profile Setting based on loginId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Delete Profile Setting
 *            description: loginId of the profile to be deleted
 *            schema:
 *              type: object
 *              required:
 *                 - loginId 
 *              properties:
 *                  loginId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 36
 *      responses:
 *          '200':
 *              description: Profile deleted successfully
 *          '404':
 *              description: Profile not found
 *          '500':
 *              description: Internal server error
 */

module.exports = router;
