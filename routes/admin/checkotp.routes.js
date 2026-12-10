const checkotpController = require('../../controller/checkotp.controller');
var express = require('express');

var router = express.Router();

router.get('/checkotps', checkotpController.getAllcheckOtpLog);
/**
 * @swagger
 * /api/bworth/checkotps:
 *   get:
 *      description: Used to get all otp
 *      tags:
 *          - Otp
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */
router.post('/getcheckOtpById', checkotpController.checkOtpById);
/**
 * @swagger
 * /api/bworth/getcheckOtpById:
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
 *                 - checkotp
 *              properties:
 *                  checkotp:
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

router.post('/checkotp', checkotpController.addcheckOtpLogs);
/**
 * @swagger
 * /api/bworth/checkotp:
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
 *                 - checkotp
 *                 - isActive
 *                 - createdAt
 *                 - updatedAt
 *                 - createdBy
 *                 - updatedBy
 *              properties:
 *                  checkotp:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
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
