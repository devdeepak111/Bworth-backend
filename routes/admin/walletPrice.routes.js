const walletPriceController = require('../../controller/walletPrice.controller');
var express = require('express');

var router = express.Router();

router.get('/getWalletPrices', walletPriceController.getAllWalletPrices);
/**
 * @swagger
 * /api/bworth/getWalletPrices:
 *   get:
 *      description: Used to get all Wallet Prices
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
router.get('/getWalletPriceById', walletPriceController.getWalletPriceById);
/**
 * @swagger
 * /api/bworth/getWalletPriceById:
 *   get:
 *      description: Use to get Wallet Price detail by sellerId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: loginId
 *            description: Token number to get Wallet Price detail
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

router.post('/addWalletPrice', walletPriceController.addWalletPrice);
/**
 * @swagger
 * /api/bworth/addWalletPrice:
 *   post:
 *      description: Use to add a new Wallet Price
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add Wallet Price
 *            description: Wallet Price data
 *            schema:
 *              type: object
 *              required:
 *                 - walletId
 *                 - price
 *              properties:
 *                  loginId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  price:
 *                      type: DECIMAL
 *                      example: 100.00
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

module.exports = router;
