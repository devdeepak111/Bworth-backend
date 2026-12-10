const multer = require('multer');
const locationListController = require('../../controller/locationlist.controller');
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
  limits: { fileSize: 1024 * 1024 * 5 }, // Limit file size to 5MB
  fileFilter: fileFilter1
});


router.post('/uploadLocationAvail', upload1.single('file'), locationListController.uploadLocationAvail);
/**
 * @swagger
 * /api/bworth/uploadLocationAvail:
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



router.get('/getLocationLists', locationListController.getAllLocationList);
/**
 * @swagger
 * /api/bworth/getLocationLists:
 *   get:
 *      description: Used to get all location lists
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

router.get('/getLocationListById', locationListController.locationListById);
/**
 * @swagger
 * /api/bworth/getLocationListById:
 *   get:
 *      description: Use to get location details by ID
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: loginId
 *            description: Address to get location details by ID
 *            required: true
 *            schema:
 *              type: BIGINT
 *              minLength: 1
 *              maxLength: 10000
 *              example: 1
 *      responses:
 *          '200':
 *              description: Resource fetched successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

router.post('/addLocationList', locationListController.addLocationList);
/**
 * @swagger
 * /api/bworth/addLocationList:
 *   post:
 *      description: Use to add a new location
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add location
 *            description: Location data
 *            schema:
 *              type: object
 *              required:
 *                 - loginId
 *                 - address
 *                 - lat
 *                 - long 
 *                 - pinCode
 *              properties:
 *                  loginId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  address:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: adarsh
 *                  lat:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 100
 *                  long:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 101
 *                  pinCode:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 101
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */


router.delete('/deleteLocationList', locationListController.deletedeleteLocationList);
/**
 * @swagger
 * /api/bworth/deleteLocationList:
 *   delete:
 *      description: Use to delete a Brand by ID
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: id
 *            description: ID of the brand to delete
 *            required: true
 *            schema: 
 *              type: BIGINT
 *              example: 34
 *      responses:
 *          '200':
 *              description: Resource deleted successfully
 *          '404':
 *              description: Brand not found
 *          '500':
 *              description: Internal server error
 */
module.exports = router;
