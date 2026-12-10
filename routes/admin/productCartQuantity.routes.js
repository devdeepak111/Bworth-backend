const productQuantityController = require('../../controller/productCartQuantity.controller');
var express = require('express');

var router = express.Router();

router.get('/getProductCartQuantities', productQuantityController.getAllProductQuantities);
/**
 * @swagger
 * /api/bworth/getProductCartQuantities:
 *   get:
 *      description: Used to get all Product Quantities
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
router.get('/getProductCartQuantityById', productQuantityController.getProductQuantityById);
/**
 * @swagger
 * /api/bworth/getProductCartQuantityById:
 *   get:
 *      description: Use to get Product Quantity detail by sellerId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: loginId
 *            description: Token number to get Product Quantity detail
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

router.post('/addProductCartQuantity', productQuantityController.addProductQuantity);
/**
 * @swagger
 * /bworth/addProductCartQuantity:
 *   post:
 *      description: Use to add a new Product Quantity
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add Product Quantity
 *            description: Product Quantity data
 *            schema:
 *              type: object
 *              required:
 *                 - loginId
 *                 - productId
 *                 - Image1
 *                 - productName
 *                 - productDescription
 *                 - quantity
 *                 - SellingPrice
 *                 - subtotal
 *                 - Colour
 *                 - Size
 *              properties:
 *                  loginId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 36
 *                  productId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  Image1:
 *                      type: STRING
 *                      example: "https://staticg.sportskeeda.com/editor/2023/03/bda84-16779522739911-1920.jpg?w=640"
 *                  productName:
 *                      type: STRING
 *                      example: lamerei
 *                  productDescription:
 *                      type: STRING
 *                      example: reversible angora cardigan
 *                  quantity:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 4
 *                  SellingPrice:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1200
 *                  subtotal:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 48000
 *                  Colour:
 *                      type: STRING
 *                      example: "#000000"
 *                  Size:
 *                      type: STRING
 *                      example: "M"
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

router.delete('/deleteProductCartQuantity', productQuantityController.deleteProductQuantity);
/**
 * @swagger
 * /api/bworth/deleteProductCartQuantity:
 *   delete:
 *      description: Use to delete a Product Quantity by loginId and productId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: loginId
 *            description: Token number to identify the user
 *            required: true
 *            schema:
 *              type: BIGINT
 *              minLength: 1
 *              maxLength: 10000
 *              example: 36
 *          - in: query
 *            name: productId
 *            description: ID of the product to delete
 *            required: true
 *            schema:
 *              type: BIGINT
 *              minLength: 1
 *              maxLength: 10000
 *              example: 1
 *      responses:
 *          '200':
 *              description: Product Quantity deleted successfully
 *          '404':
 *              description: Product Quantity not found
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */
module.exports = router;
