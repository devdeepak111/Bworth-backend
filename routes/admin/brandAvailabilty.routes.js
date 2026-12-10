const brandAvailabilityController = require('../../controller/brandAvailability.controller');
var express = require('express');

var router = express.Router();

router.get('/getBrandAvailabilities', brandAvailabilityController.getAllBrandAvailabilities);
/**
 * @swagger
 * /api/bworth/getBrandAvailabilities:
 *   get:
 *      description: Used to get all Brand Availabilities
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

router.post('/addBrandAvailability', brandAvailabilityController.addBrandAvailability);
/**
 * @swagger
 * /api/bworth/addBrandAvailability:
 *   post:
 *      description: Use to add a new Brand Availability
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add Brand Availability
 *            description: Brand Availability data
 *            schema:
 *              type: object
 *              required:
 *                 - brandId
 *                 - availability
 *              properties:
 *                  brandId:
 *                      type: BIGINT
 *                      example: 36
 *                  availability:
 *                      type: BOOLEAN
 *                      example: true
 *      responses:
 *          '200':
 *              description: Brand Availability added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

module.exports = router;

