const productAvailabilityController = require('../../controller/productAvailabilities.controller');
var express = require('express');

var router = express.Router();

router.get('/getProductAvailabilities', productAvailabilityController.getAllProductAvailabilities);
/**
 * @swagger
 * /api/bworth/getProductAvailabilities:
 *   get:
 *      description: Used to get all Product Availabilities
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

router.post('/addProductAvailability', productAvailabilityController.addProductAvailability);
/**
 * @swagger
 * /api/bworth/addProductAvailability:
 *   post:
 *      description: Use to add a new Product Availability
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add Product Availability
 *            description: Product Availability data
 *            schema:
 *              type: object
 *              required:
 *                 - productId
 *                 - availability
 *              properties:
 *                  productId:
 *                      type: BIGINT
 *                      example: 36
 *                  availability:
 *                      type: BOOLEAN
 *                      example: true
 *      responses:
 *          '200':
 *              description: Product Availability added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

module.exports = router;
