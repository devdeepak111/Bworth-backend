const CheckTokenNumberController = require('../../controller/checkToken.controller');
var express = require('express');

var router = express.Router();

router.get('/checktokenNumbers', CheckTokenNumberController.getAllcheckTokenNumber);
/**
 * @swagger
 * /api/bworth/checktokenNumbers:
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
router.post('/getcheckTokenNumberById', CheckTokenNumberController.getcheckTokenNumberById);
/**
 * @swagger
 * /api/bworth/getcheckTokenNumberById:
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
 *                 - checktokenNumber
 *              properties:
 *                  checktokenNumber:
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

router.post('/checkTokenNumber', CheckTokenNumberController.addcheckTokenNumber);
/**
 * @swagger
 * /api/bworth/checkTokenNumber:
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
 *                 - checktokenNumber
 *                 - isActive
 *                 - createdAt
 *                 - updatedAt
 *                 - createdBy
 *                 - updatedBy
 *              properties:
 *                  checktokenNumber:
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
