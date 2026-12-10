const wardrobeClothesController = require('../../controller/wardrobeClothes.controller');
var express = require('express');

var router = express.Router();

router.get('/getwardrobeClothes', wardrobeClothesController.getAllwardrobeClothes);
/**
 * @swagger
 * /api/bworth/getwardrobeClothes:
 *   get:
 *      description: Used to get all wardrobeClothes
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
router.get('/getwardrobeClothesById', wardrobeClothesController.getwardrobeClothesById);
/**
 * @swagger
 * /api/bworth/getwardrobeClothesById:
 *   get:
 *      description: Use to get wardrobeClothes by clotheId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: loginId
 *            description: ID of the wardrobe cloth
 *            schema:
 *              type: BIGINT
 *              required: true
 *              example: 1
 *      responses:
 *          '200':
 *              description: Resource retrieved successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

router.post('/addwardrobeClothe', wardrobeClothesController.addwardrobeClothes);
/**
 * @swagger
 * /api/bworth/addwardrobeClothe:
 *   post:
 *      description: Use to create new wardrobeClothes 
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add wardrobeClothes 
 *            description: wardrobeClothes  data
 *            schema:
 *              type: object
 *              required:
 *                 - loginId
 *                 - warmClothes
 *                 - bedsheets
 *                 - anyClothes
 *                 - totalQuantity
 *                 - confirmation
 *              properties:
 *                  loginId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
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
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

module.exports = router;
