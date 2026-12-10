const underBwalletController = require('../../controller/underBwallet.controller');
var express = require('express');

var router = express.Router();

router.get('/getUnderBwallets', underBwalletController.getAllUnderBwallets);
/**
 * @swagger
 * /api/bworth/getUnderBwallets:
 *   get:
 *      description: Used to get all Under Bwallets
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
router.get('/getUnderBwalletById', underBwalletController.getUnderBwalletById);
/**
 * @swagger
 * /api/bworth/getUnderBwalletById:
 *   get:
 *      description: Use to get Under Bwallet detail by collectionId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: collectionId
 *            description: Collection ID to get Under Bwallet detail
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

router.post('/addUnderBwallet', underBwalletController.addUnderBwallet);
/**
 * @swagger
 * /api/bworth/addUnderBwallet:
 *   post:
 *      description: Use to add a new Under Bwallet
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add Under Bwallet
 *            description: Under Bwallet data
 *            schema:
 *              type: object
 *              required:
 *                 - productImage
 *                 - categoryType
 *              properties:
 *                  productImage:
 *                      type: STRING
 *                      example: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRg_27mHZ2xamSymR3ic7t9uGTbCXjcCfLjA&s"
 *                  categoryType:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 1000
 *                      example: men
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

module.exports = router;
