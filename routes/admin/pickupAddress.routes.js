const PickupAddressController = require('../../controller/pickupAddress.controller');
var express = require('express');

var router = express.Router();

router.get('/getPickupAddresses', PickupAddressController.getAllPickupAddresses);
/**
 * @swagger
 * /api/bworth/getPickupAddresses:
 *   get:
 *      description: Used to get all pickup addresses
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
router.get('/getPickupAddressById', PickupAddressController.pickupAddressById);
/**
 * @swagger
 * /api/bworth/getPickupAddressById:
 *   get:
 *      description: Use to get pickup address details by userId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: loginId
 *            description: The pickup address to fetch details for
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

router.post('/addPickupAddress', PickupAddressController.addPickupAddress);
/**
 * @swagger
 * /api/bworth/addPickupAddress:
 *   post:
 *      description: Use to create a new pickup address
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add pickup address
 *            description: Pickup address data
 *            schema:
 *              type: object
 *              required:
 *                 - loginId
 *                 - phoneNumber
 *                 - pinCode
 *                 - fullName
 *              properties:
 *                  loginId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 36
 *                  phoneNumber:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: D_10097
 *                  fullName:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: zxxzcxcz
 *                  state:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: Shiv Mandir
 *                  City:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: Shiv Mandir
 *                  houseNumberBuildingName:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: Shiv Mandir
 *                  roadNameArea:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: Shiv Mandir
 *                  typeAddress:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: Shiv Mandir
 *                  pinCode:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1235
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

module.exports = router;
