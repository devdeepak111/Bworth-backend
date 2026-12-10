const homeBannerController = require('../../controller/homeBanner.controller');
var express = require('express');
const app = express();
const path = require('path');
var router = express.Router();
const multer = require('multer');
var router = express.Router();
// Middleware to parse JSON data
app.use(express.json());
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/'); // Specify the folder to save the images
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const sanitizedFilename = file.originalname.replace(/\s+/g, '_'); // Replace spaces with underscores
        cb(null, uniqueSuffix + '-' + sanitizedFilename); // Use a unique name for each file
    }
});

 
const upload = multer({ storage: storage });
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
console.log("Serving static files from:", path.join(__dirname, 'uploads'));


router.post('/addHomeBanner',homeBannerController.addHomeBanner);
    // upload.single('bannerImage'), homeBannerController.addHomeBanner);
/**
 * @swagger
 * /api/bworth/addHomeBanner:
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
 *                 - loginId
 *                 - bannerImage
 *              properties:
 *                  loginId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 36
 *                  bannerImage:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: "ABC"
 *      responses:
 *          '200':
 *              description: Favourite added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */
router.get('/getHomeBanners', homeBannerController.getAllHomeBanners);
/**
 * @swagger
 * /api/bworth/getHomeBanners:
 *   get:
 *      description: Used to get all Home Banners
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
router.get('/getHomeBannerById', homeBannerController.getHomeBannerById);
/**
 * @swagger
 * /api/bworth/getHomeBannerById:
 *   get:
 *      description: Use to get Home Banner detail by bannerId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: loginId
 *            description: Banner ID to get Home Banner detail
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



router.delete('/deleteHomeBanner', homeBannerController.deleteHomeBanner);
/**
 * @swagger
 * /api/bworth/deleteHomeBanner:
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
