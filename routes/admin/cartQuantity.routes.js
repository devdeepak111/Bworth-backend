const cartQuantityController = require('../../controller/cartQuantity.controller');
var express = require('express');

var router = express.Router();

router.get('/getCartQuantities', cartQuantityController.getAllCartQuantities);
/**
 * @swagger
 * /api/bworth/getCartQuantities:
 *   get:
 *      description: Used to get all Cart Quantities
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
router.get('/getCartQuantityById', cartQuantityController.getCartQuantityById);
/**
 * @swagger
 * /api/bworth/getCartQuantityById:
 *   get:
 *      description: Use to get Cart Quantity detail by sellerId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: cartId
 *            description: Seller ID to get Cart Quantity detail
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

router.post('/addCartQuantity', cartQuantityController.addCartQuantity);
/**
 * @swagger
 * /api/bworth/addCartQuantity:
 *   post:
 *      description: Use to add a new Cart Quantity
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add Cart Quantity
 *            description: Cart Quantity data
 *            schema:
 *              type: object
 *              required:
 *                 - cartId
 *                 - quantity
 *                 - isActive
 *                 - createdAt
 *                 - updatedAt
 *                 - createdBy
 *                 - updatedBy
 *              properties:
 *                  cartId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  quantity:
 *                      type: INTEGER
 *                      example: 10
 *                  isActive:
 *                      type: BOOLEAN
 *                      minLength: 1
 *                      maxLength: 1
 *                      example: 1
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
