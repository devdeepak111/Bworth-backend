const productPaymentController = require('../../controller/productPayment.controller');
var express = require('express');

var router = express.Router();


router.post('/getProductPaymentById', productPaymentController.getProductPaymentById);
/**
 * @swagger
 * /api/bworth/getProductPaymentById:
 *   post:
 *      description: Use to get user detail by userId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Get User by id
 *            description: Use to get user detail by userId
 *            schema:
 *              type: object
 *              required:
 *                 - loginId
 *              properties:
 *                  loginId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 66
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */



router.post('/addProductPayment', productPaymentController.addProductPayment);
/**
 * @swagger
 * /api/bworth/addProductPayment:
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
 *                 - Mrp
 *                 - productDiscount
 *                 - itemTotal
 *                 - handlingCharge
 *                 - deliveryCharge
 *                 - feedingIndiaDonation
 *                 - billTotal
 *                 - orderId
 *                 - payment
 *                 - deliverAddress
 *                 - orderPlaced
 *                 - toPay
 *                 - ProductData
 *              properties:
 *                  loginId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 36
 *                  Mrp:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 36
 *                  productDiscount:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 36
 *                  itemTotal:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 36
 *                  handlingCharge:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 36
 *                  deliveryCharge:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 36
 *                  feedingIndiaDonation:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 36
 *                  billTotal:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 36
 *                  orderId:
 *                      type: STRING
 *                      example: "ORD04823698"
 *                  payment:
 *                      type: STRING
 *                      example: "Paid Online"
 *                  deliverAddress:
 *                      type: STRING
 *                      example: "Paid Online"
 *                  orderPlaced:
 *                      type: STRING
 *                      example: "Paid Online"
 *                  toPay:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1344
 *                  ProductData:
 *                      type: array
 *                      items:
 *                        type: object
 *                        required:
 *                          - productId
 *                          - productQuantity
 *                          - size
 *                          - color
 *                        properties:
 *                          productId:
 *                            type: BIGINT
 *                            example: 5
 *                          productQuantity:
 *                            type: BIGINT
 *                            example: 5
 *                          size:
 *                            type: STRING
 *                            example: "XL"
 *                          color:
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


module.exports = router;
