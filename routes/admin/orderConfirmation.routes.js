const orderConfirmationController = require('../../controller/orderConfirmation.controller');
var express = require('express');

var router = express.Router();

router.get('/getOrderConfirmations', orderConfirmationController.getAllOrderConfirmations);
/**
 * @swagger
 * /api/bworth/getOrderConfirmations:
 *   get:
 *      description: Used to get all Order Confirmations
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
router.get('/getOrderConfirmationById', orderConfirmationController.getOrderConfirmationById);
/**
 * @swagger
 * /api/bworth/getOrderConfirmationById:
 *   get:
 *      description: Use to get Order Confirmation detail by sellerId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: loginId
 *            description: Token number to get Order Confirmation detail
 *            required: true
 *            schema:
 *              type: BIGINT
 *              minLength: 1
 *              maxLength: 10000
 *              example: 36
 *          - in: query
 *            name: orderId
 *            description: Order ID to get Order Confirmation detail
 *            required: true
 *            schema:
 *              type: string
 *              example: "abc123"
 *      responses:
 *          '200':
 *              description: Resource fetched successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

router.post('/addOrderConfirmation', orderConfirmationController.addOrderConfirmation);
/**
 * @swagger
 * /api/bworth/addOrderConfirmation:
 *   post:
 *      description: Use to add a new Order Confirmation
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add Order Confirmation
 *            description: Order Confirmation data
 *            schema:
 *              type: object
 *              required:
 *                 - loginId
 *                 - confirmation
 *                 - subtotal
 *                 - superCoins
 *                 - orderId
 *                 - merchantTransactionId
 *                 - transitionId
 *                 - awb_number
 *                 - sc_confirmation_no
 *                 - invociePdfUrl
 *              properties:
 *                  loginId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 36
 *                  confirmation:
 *                      type: BOOLEAN
 *                      minLength: 1
 *                      maxLength: 1
 *                      example: true
 *                  subtotal:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 0
 *                  superCoins:
 * 
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 0
 *                  orderId:
 *                      type: STRING
 *                      example: 0RD04823698
 *                  merchantTransactionId:
 *                      type: STRING
 *                      example: 0RD04823698
 *                  transitionId:
 *                      type: STRING
 *                      example: 0RD04823698
 *                  awb_number:
 *                      type: STRING
 *                      example: 0RD04823698
 *                  sc_confirmation_no:
 *                      type: STRING
 *                      example: 0RD04823698
 *                  invociePdfUrl:
 *                      type: STRING
 *                      example: 0RD04823698
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

module.exports = router;
