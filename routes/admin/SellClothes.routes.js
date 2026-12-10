const SellClothesController = require('../../controller/SellClothes.controller');
var express = require('express');

var router = express.Router();

router.get('/getSellClothes', SellClothesController.getAllSellClothes);
/**
 * @swagger
 * /api/bworth/getSellClothes:
 *   get:
 *      description: Used to get all Sell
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
router.get('/getSellClothesById', SellClothesController.SellClothesById);
/**
 * @swagger
 * /api/bworth/getSellClothesById:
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


router.post('/addSellClothe', SellClothesController.addSellClothes);
/**
 * @swagger
 * /api/bworth/addSellClothe:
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
 *                 - sell
 *              properties:
 *                  loginId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 36
 *                  sell:
 *                      type: BOOLEAN
 *                      minLength: 1
 *                      maxLength: 1
 *                      example: 0
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

module.exports = router;
