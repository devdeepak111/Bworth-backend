const dropTokenController = require('../../controller/dropToken.controller');
var express = require('express');
var router = express.Router();

router.get('/getDropTokenAdmin', dropTokenController.getDropTokenAdmin);
/**
 * @swagger
 * /api/bworth/getDropTokenAdmin:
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

router.get('/getDropTokens', dropTokenController.getAllDropTokens);

/**
 * @swagger
 * /api/bworth/getDropTokens:
 *   get:
 *      description: Use to get Favourite detail by id
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: loginId
 *            description: Token number to get Favourite detail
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

router.post('/addDropToken', dropTokenController.addDropToken);

/**
 * @swagger
 * /api/bworth/addDropToken:
 *   post:
 *      description: Use to add a new Drop Token
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add Drop Token
 *            description: Drop Token data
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
 *          '201':
 *              description: Drop Token created successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

module.exports = router;
