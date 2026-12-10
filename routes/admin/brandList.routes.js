const brandsListController = require('../../controller/brandList.controller');
var express = require('express');

var router = express.Router();
const multer = require('multer');
// Set up storage configuration for Multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/'); // Specify the folder to save the images
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + '-' + file.originalname); // Use a unique name for each file
    }
});

// Initialize multer with the storage configuration
const upload = multer({ storage: storage });
router.get('/getBrandsList', brandsListController.getAllBrandsList);
/**
 * @swagger
 * /api/bworth/getBrandsList:
 *   get:
 *      description: Used to get all Brands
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
router.get('/getBrandsListById', brandsListController.getBrandById);
/**
 * @swagger
 * /api/bworth/getBrandsListById:
 *   get:
 *      description: Use to get Brand detail by brandId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: loginId
 *            description: Brand ID to get Brand detail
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

router.post('/addBrandsList',brandsListController.addBrand);
/**
 * @swagger
 * /api/bworth/addBrandsList:
 *   post:
 *      description: Use to add a new Favourite
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add Favourite
 *            description: Favourite data
 *            schema:
 *              type: object
 *              required:
 *                 - brandImage
 *                 - brandName
 *                 - categoryType
 *              properties:
 *                  brandImage:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: "ABC"
 *                  brandName:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: "ABC"
 *                  categoryType:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: "ABC"
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

router.delete('/deleteBrand', brandsListController.deleteBrand);
/**
 * @swagger
 * /api/bworth/deleteBrand:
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
