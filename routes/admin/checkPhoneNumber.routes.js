const checkphoneNumberController = require('../../controller/checkPhoneNumber.controller');
var express = require('express');

var router = express.Router();

router.get('/checkphoneNumbers', checkphoneNumberController.getAllcheckPhoneNumber);
/**
 * @swagger
 * /api/bworth/checkphoneNumbers:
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
router.post('/getcheckPhoneNumberById', checkphoneNumberController.getcheckPhoneNumberById);
/**
 * @swagger
 * /api/bworth/getcheckPhoneNumberById:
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
 *                 - checkphoneNumber
 *              properties:
 *                  checkphoneNumber:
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

router.post('/checkPhoneNumber', checkphoneNumberController.addcheckPhoneNumber);
/**
 * @swagger
 * /api/bworth/checkPhoneNumber:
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
 *                 - checkphoneNumber
 *                 - isActive
 *                 - createdAt
 *                 - updatedAt
 *                 - createdBy
 *                 - updatedBy
 *              properties:
 *                  checkphoneNumber:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  isActive:
 *                      type: BOOLEAN
 *                      minLength: 1
 *                      maxLength: 1
 *                      example: 1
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
