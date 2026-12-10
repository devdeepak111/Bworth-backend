const LocationAddressController = require('../../controller/LocationAddress.controller');
var express = require('express');

var router = express.Router();

router.get('/getLocationAddresss', LocationAddressController.getAllLocationAddress);
/**
 * @swagger
 * /api/bworth/getLocationAddresss:
 *   get:
 *      description: Used to get all otp
 *      tags:
 *          - Application
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */
router.get('/getLocationAddressById', LocationAddressController.LocationAddressById);
/**
 * @swagger
 * /api/bworth/getLocationAddressById:
 *   get:
 *      description: Use to get user Address detail by userId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: loginId
 *            description: The address to fetch details for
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

router.post('/addLocationAddress', LocationAddressController.addLocationAddress);
/**
 * @swagger
 * /api/bworth/addLocationAddress:
 *   post:
 *      description: Use to create new otp
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add brand
 *            description: brand data
 *            schema:
 *              type: object
 *              required:
 *                 - loginId
 *                 - address
 *                 - lat
 *                 - long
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
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

module.exports = router;
