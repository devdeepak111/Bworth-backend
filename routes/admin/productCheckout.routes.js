const productCheckoutController = require('../../controller/productCheckout.controller');

var express = require('express');

var router = express.Router();

// router.get('/getProductCheckouts', productCheckoutController.getAllProductCheckouts);
// /**
//  * @swagger
//  * /api/bworth/getProductCheckouts:
//  *   get:
//  *      description: Used to get all Product Checkouts
//  *      tags:
//  *          - Application
//  *      responses:
//  *          '200':
//  *              description: Resource fetched successfully
//  *          '500':
//  *              description: Internal server error
//  *          '400':
//  *              description: Bad request
//  */
router.get('/getProductCheckoutById', productCheckoutController.getProductCheckoutById);
/**
 * @swagger
 * /api/bworth/getProductCheckoutById:
 *   get:
 *      description: Use to get Product Checkout detail by sellerId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: loginId
 *            description: Token number to get Product Checkout detail
 *            required: true
 *            schema:
 *              type: BIGINT
 *              minLength: 1
 *              maxLength: 10000
 *              example: 201
 *      responses:
 *          '200':
 *              description: Resource fetched successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

router.post('/addProductCheckout', productCheckoutController.addProductCheckout);
/**
 * @swagger
 * /api/bworth/addProductCheckout:
 *   post:
 *      description: Use to add a new Product Checkout
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add Product Checkout
 *            description: Product checkout data with multiple products
 *            schema:
 *              type: object
 *              required:
 *                 - loginId
 *                 - productId
 *                 - fullAddress
 *                 - promoCode
 *                 - subtotal
 *                 - ProductData
 *                 - pincode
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
 *                      example: 12
 *                  fullAddress:
 *                      type: STRING
 *                      example: "1234 Main St, City, State, ZIP"
 *                  promoCode:
 *                      type: STRING
 *                      example: "AB34TR"
 *                  pincode:
 *                      type: STRING
 *                      example: "454578"
 *                  subtotal:
 *                      type: DECIMAL
 *                      example: 48000
 *                  ProductData:
 *                      type: array
 *                      items:
 *                        type: object
 *                        required:
 *                          - productId
 *                          - productQuantity
 *                          - Size
 *                          - Colour
 *                          - price
 *                          - Weight
*                           - Length
*                           - Height
*                           - Width
*                           - SKUCode
 *                        properties:
 *                          productId:
 *                            type: BIGINT
 *                            example: 5
 *                          Weight:
 *                            type: STRING
 *                            example: 5
 *                          Length:
 *                            type: STRING
 *                            example: 5
 *                          Width:
 *                            type: STRING
 *                            example: 5
 *                          SKUCode:
 *                            type: STRING
 *                            example: 5
 *                          Height:
 *                            type: STRING
 *                            example: 5
 *                          price:
 *                            type: BIGINT
 *                            example: 5
 *                          productQuantity:
 *                            type: BIGINT
 *                            example: 5
 *                          Size:
 *                            type: STRING
 *                            example: "XL"
 *                          Colour:
 *                            type: STRING
 *                            example: "#000"
 *      responses:
 *          '201':
 *              description: Product checkout successfully added
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

// API route for deleting all product checkout data
router.post('/deleteProductCheckout', productCheckoutController.deleteProductCheckout);

/**
 * @swagger
 * /api/bworth/deleteProductCheckout:
 *   post:
 *      description: Use to delete all added product checkout data and related product data
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Delete Product Checkout
 *            description: Identifiers to delete the data
 *            schema:
 *              type: object
 *              required:
 *                 - loginId
 *              properties:
 *                  loginId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 36
 *      responses:
 *          '200':
 *              description: Data successfully deleted
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

module.exports = router;
