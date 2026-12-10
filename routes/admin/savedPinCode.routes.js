const savedPinCodeController = require('../../controller/savedPinCode.controller');
var express = require('express');

var router = express.Router();


router.get('/getSavedPinCodeById', savedPinCodeController.getSavedPinCodeById);
/**
 * @swagger
 * /api/bworth/getSavedPinCodeById:
 *   get:
 *      description: Use to get Saved Pin Code detail by pinCodeId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: pinCode
 *            description: Pin Code ID to get Saved Pin Code detail
 *            required: true
 *            schema:
 *              type: STRING
 *              minLength: 1
 *              maxLength: 10000
 *              example: "122001"
 *      responses:
 *          '200':
 *              description: Resource fetched successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

router.post('/addSavedPinCode', savedPinCodeController.addSavedPinCode);
/**
 * @swagger
 * /api/bworth/addSavedPinCode:
 *   post:
 *      description: Use to add a new Saved Pin Code
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add Saved Pin Code
 *            description: Saved Pin Code data
 *            schema:
 *              type: object
 *              required:
 *                 - pinCode
 *                 - areaName
 *                 - place
 *              properties:
 *                  pinCode:
 *                      type: STRING
 *                      example: "122001"
 *                  areaName:
 *                      type: STRING
 *                      example: "123456"
 *                  place:
 *                      type: STRING
 *                      example: layout
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

module.exports = router;
