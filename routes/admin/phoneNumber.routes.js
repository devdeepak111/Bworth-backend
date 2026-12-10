const phoneNumberController = require('../../controller/phoneNumber.controller');
var express = require('express');

var router = express.Router();

router.get('/getphoneNumbers', phoneNumberController.getAllPhoneNumber);
/**
 * @swagger
 * /api/bworth/getphoneNumbers:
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
router.get('/getPhoneNumberById', phoneNumberController.getPhoneNumberById);
/**
 * @swagger
 * /api/bworth/getPhoneNumberById:
 *   get:
 *      description: Use to get user address detail by userId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: id
 *            description: The phone number to get user address detail
 *            required: true
 *            schema:
 *              type: BIGINT
 *              example: 1
 *      responses:
 *          '200':
 *              description: Resource fetched successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

router.post('/addPhoneNumber', phoneNumberController.addPhoneNumber);
/**
 * @swagger
 * /api/bworth/addPhoneNumber:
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
 *                 - phoneNumber
 *              properties:
 *                  phoneNumber:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

module.exports = router;
