const otpController = require('../../controller/otp.controller');
var express = require('express');

var router = express.Router();

router.get('/getOtps', otpController.getAllOtpLog);
/**
 * @swagger
 * /api/bworth/getOtps:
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
// Change POST to GET method
router.get('/getOtpById', otpController.OtpById);
/**
 * @swagger
 * /api/bworth/getOtpById:
 *   get:
 *      description: Use to get user Address detail by userId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: loginId
 *            description: OTP to identify the user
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

router.post('/addOtp', otpController.addOtpLogs);
/**
 * @swagger
 * /api/bworth/addOtp:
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
 *                 - otp
 *              properties:
 *                  loginId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  otp:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1234
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

module.exports = router;
