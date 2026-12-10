const TokenNumberController = require('../../controller/TokenNumber.controller');
var express = require('express');

var router = express.Router();

router.get('/getTokenNumbers', TokenNumberController.getAllTokenNumber);
/**
 * @swagger
 * /api/bworth/getTokenNumbers:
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
router.get('/getTokenNumberById', TokenNumberController.getTokenNumberById);
/**
 * @swagger
 * /api/bworth/getTokenNumberById:
 *   get:
 *      description: Use to get user Address detail by tokenNumber
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: loginId
 *            description: Token number to get user Address detail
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

router.post('/addTokenNumber', TokenNumberController.addTokenNumber);
/**
 * @swagger
 * /api/bworth/addTokenNumber:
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
 *              properties:
 *                  loginId:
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
