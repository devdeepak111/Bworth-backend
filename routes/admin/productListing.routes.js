const productListingController = require('../../controller/productListing.controller');
var express = require('express');

var router = express.Router();

router.get('/getProductListings', productListingController.getAllProductListings);
/**
 * @swagger
 * /api/bworth/getProductListings:
 *   get:
 *      description: Used to get all Product Listings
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
router.get('/getProductListingById', productListingController.getProductListingById);
/**
 * @swagger
 * /api/bworth/getProductListingById:
 *   get:
 *      description: Use to get Product Listing detail by sellerId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: id
 *            description: Token number to get Product Listing detail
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

router.post('/addProductListing', productListingController.addProductListing);
/**
 * @swagger
 * /api/bworth/addProductListing:
 *   post:
 *      description: Use to add a new Product Listing
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add Product Listing
 *            description: Product Listing data
 *            schema:
 *              type: object
 *              required:
 *                 - Image1
 *                 - productName
 *                 - productDescription
 *                 - SellingPrice
 *                 - favourite
 *                 - For
 *              properties:
 *                  Image1:
 *                      type: STRING
 *                      example: "https://staticg.sportskeeda.com/editor/2023/03/bda84-16779522739911-1920.jpg?w=640"
 *                  productName:
 *                      type: STRING
 *                      example: 21WN
 *                  productDescription:
 *                      type: STRING
 *                      example: reversible angora cardigan
 *                  SellingPrice:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1200
 *                  favourite:
 *                      type: BOOLEAN
 *                      minLength: 1
 *                      maxLength: 1
 *                      example: true
 *                  For:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 1000
 *                      example: men
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

module.exports = router;
