const multer = require('multer');
const dropLocationController = require('../../controller/dropLocation.controller');
var express = require('express');

const storage1 = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './uploads/xlsx'); // Ensure this folder exists
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname); // File name will be a timestamp + original name
  }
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

var router = express.Router();
const upload1 = multer({
  storage: storage1,
  limits: { fileSize: 1024 * 1024 * 5 }, // Limit file size to 5MB
  fileFilter: fileFilter1
});

router.post('/uploadDropLocation', upload1.single('file'), dropLocationController.uploadDropLocation);
/**
 * @swagger
 * /api/bworth/uploadDropLocation:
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


router.delete('/deleteDropLocation', dropLocationController.deleteDropLocation);
/**
 * @swagger
 * /api/bworth/deleteDropLocation:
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
router.get('/getDropLocations', dropLocationController.getAllDropLocations);
/**
 * @swagger
 * /api/bworth/getDropLocations:
 *   get:
 *      description: Used to get all drop locations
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
router.get('/getDropLocationById', dropLocationController.dropLocationById);
/**
 * @swagger
 * /api/bworth/getDropLocationById:
 *   get:
 *      description: Use to get drop location details by userId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: pinCode
 *            description: The drop location to fetch details for
 *            required: true
 *            schema:
 *              type: BIGINT
 *              minLength: 1
 *              maxLength: 10000
 *              example: 263126
 *      responses:
 *          '200':
 *              description: Resource fetched successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

router.post('/addDropLocation', dropLocationController.addDropLocation);
/**
 * @swagger
 * /api/bworth/addDropLocation:
 *   post:
 *      description: Use to create a new drop location
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add drop location
 *            description: Drop location data
 *            schema:
 *              type: object
 *              required:
 *                 - loginId
 *                 - address
 *                 - lat
 *                 - long
 *                 - pinCode
 *                 - vendorId
 *                 - vendorName
 *                 - phone
 *              properties:
 *                  loginId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 36
 *                  address:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: Layout-2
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
 *                  vendorId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 101
 *                  vendorName:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: vendor
 *                  phone:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 6395011041
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

module.exports = router;
