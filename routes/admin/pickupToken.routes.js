const pickupTokenController = require('../../controller/pickupToken.controller');
var express = require('express');

var router = express.Router();

router.get('/getPickupTokenAdmin', pickupTokenController.getPickupTokenAdmin);
/**
 * @swagger
 * /api/bworth/getPickupTokenAdmin:
 *   get:
 *      description: Used to get all Favourites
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

router.get('/getPickupTokens', pickupTokenController.getAllPickupTokens);
/**
 * @swagger
 * /api/bworth/getPickupTokens:
 *   get:
 *      description: Use to get Privacy Policy detail by sellerId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: loginId
 *            description: Token number to get Privacy Policy detail
 *            required: true
 *            schema:
 *              type: BIGINT
 *              minLength: 1
 *              maxLength: 10000
 *              example: 36
 *      responses:
 *          '200':
 *              description: Resource fetched successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */


router.post('/addPickupToken', pickupTokenController.addPickupToken);
/**
 * @swagger
 * /api/bworth/addPickupToken:
 *   post:
 *      description: Use to add a new Pickup Token
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add Pickup Token
 *            description: Pickup Token data
 *            schema:
 *              type: object
 *              required:
 *                 - loginId
 *                 - orderId
 *                 - warmClothes
 *                 - bedsheets
 *                 - anyClothes
 *                 - totalQuantity
 *                 - confirmation
 *                 - weight
 *                 - coin
 *              properties:
 *                  loginId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 36
 *                  warmClothes:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  bedsheets:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  anyClothes:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  totalQuantity:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  confirmation:
 *                      type: BOOLEAN
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  weight:
 *                      type: BOOLEAN
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  coin:
 *                      type: BOOLEAN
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
