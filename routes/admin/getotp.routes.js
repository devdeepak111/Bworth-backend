const otpController = require('../../controller/otp.controller');
var express = require('express');

var router = express.Router();

router.get('/otps', otpController.getAllOtpLog);
/**
 * @swagger
 * /api/bworth/otps:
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
router.post('/getOtpById', otpController.OtpById);
/**
 * @swagger
 * /api/bworth/getOtpById:
 *   post:
 *      description: Use to get user Address detail by userId
 *      tags:
 *          - Otp
 *      parameters:
 *          - in: body
 *            name: Get otp by id
 *            description: Use to get user Address detail by userId
 *            schema:
 *              type: object
 *              required:
 *                 - otp
 *              properties:
 *                  otp:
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

router.post('/otp', otpController.addOtpLogs);
/**
 * @swagger
 * /api/bworth/otp:
 *   post:
 *      description: Use to create new otp
 *      tags:
 *          - Otp
 *      parameters:
 *          - in: body
 *            name: Add brand
 *            description: brand data
 *            schema:
 *              type: object
 *              required:
 *                 - otp
 *                 - isActive
 *                 - createdAt
 *                 - updatedAt
 *                 - createdBy
 *                 - updatedBy
 *              properties:
 *                  otp:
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
