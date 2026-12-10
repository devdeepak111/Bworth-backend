const GenerateTokenNumberController = require('../../controller/generateTokenNumber.controller');
var express = require('express');

var router = express.Router();

router.get('/generatetokenNumbers', GenerateTokenNumberController.getAllGenerateTokenNumber);
/**
 * @swagger
 * /api/bworth/generatetokenNumbers:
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
router.post('/getGenerateTokenNumberById', GenerateTokenNumberController.getGenerateTokenNumberById);
/**
 * @swagger
 * /api/bworth/getGenerateTokenNumberById:
 *   post:
 *      description: Use to get user Address detail by userId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Get otp by id
 *            description: Use to get user Address detail by userId
 *            schema:
 *              type: object
 *              required:
 *                 - generatetokenNumber
 *              properties:
 *                  generatetokenNumber:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: ABER1233
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

router.post('/generateTokenNumber', GenerateTokenNumberController.addGenerateTokenNumber);
/**
 * @swagger
 * /api/bworth/generateTokenNumber:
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
 *                 - generatetokenNumber
 *                 - isActive
 *                 - createdAt
 *                 - updatedAt
 *                 - createdBy
 *                 - updatedBy
 *              properties:
 *                  generatetokenNumber:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: ABER1233
 *                  isActive:
 *                      type: BOOLEAN
 *                      minLength: 1
 *                      maxLength: 1
 *                      example: 0
 *                  createdBy:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  updatedBy:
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
