const favouriteBrandsListController = require('../../controller/favouriteBrandsList.controller');
var express = require('express');

var router = express.Router();

router.get('/getFavouriteBrandsList', favouriteBrandsListController.getAllFavouriteBrandsList);
/**
 * @swagger
 * /api/bworth/getFavouriteBrandsList:
 *   get:
 *      description: Used to get all Favourite Brands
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
router.get('/getFavouriteBrandsListById', favouriteBrandsListController.getFavouriteBrandById);
/**
 * @swagger
 * /api/bworth/getFavouriteBrandsListById:
 *   get:
 *      description: Use to get Favourite Brand detail by brandId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: brandId
 *            description: Brand ID to get Favourite Brand detail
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

router.post('/addFavouriteBrandsList', favouriteBrandsListController.addFavouriteBrand);
/**
 * @swagger
 * /api/bworth/addFavouriteBrandsList:
 *   post:
 *      description: Use to add a new Favourite Brand
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add Favourite Brand
 *            description: Favourite Brand data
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
 *                      maxLength: 1000
 *                      example: https://staticg.sportskeeda.com/editor/2023/03/bda84-16779522739911-1920.jpg?w=640"
 *                  brandName:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 1000
 *                      example: puma
 *                  categoryType:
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


