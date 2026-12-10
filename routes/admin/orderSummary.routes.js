const orderSummaryController = require('../../controller/orderSummary.controller');
var express = require('express');

var router = express.Router();

router.get('/getOrderSummaries', orderSummaryController.getAllOrderSummaries);
/**
 * @swagger
 * /api/bworth/getOrderSummaries:
 *   get:
 *      description: Used to get all Order Summaries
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
router.get('/getOrderSummaryById', orderSummaryController.getOrderSummaryById);
/**
 * @swagger
 * /api/bworth/getOrderSummaryById:
 *   get:
 *      description: Use to get Order Summary detail by loginId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: loginId
 *            description: Token number to get Order Summary detail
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

router.post('/addOrderSummary', orderSummaryController.addOrderSummary);
/**
 * @swagger
 * /api/bworth/addOrderSummary:
 *   post:
 *      description: Use to add a new Order Summary
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add Order Summary
 *            description: Order Summary data
 *            schema:
 *              type: object
 *              required:
 *                 - loginId
 *                 - arrivingMessage     
 *                 - itemCount   
 *                 - mrp
 *                 - productDiscount
 *                 - itemTotal
 *                 - handlingCharge
 *                 - deliveryCharge
 *                 - feedingDonation
 *                 - billTotal
 *                 - orderId
 *                 - payment
 *                 - deliverTo
 *                 - orderPlaced
 *              properties:
 *                  loginId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 36
 *                  arrivingMessage:
 *                      type: STRING
 *                      example: "Arriving at 1:31 pm"
 *                  itemCount:
 *                      type: DECIMAL
 *                      example: 3
 *                  mrp:
 *                      type: DECIMAL
 *                      example: 178
 *                  productDiscount:
 *                      type: DECIMAL
 *                      example: 178
 *                  itemTotal:
 *                      type: DECIMAL
 *                      example: 178
 *                  handlingCharge:
 *                      type: DECIMAL
 *                      example: 178
 *                  deliveryCharge:
 *                      type: DECIMAL
 *                      example: 178
 *                  feedingDonation:
 *                      type: DECIMAL
 *                      example: 178
 *                  billTotal:
 *                      type: DECIMAL
 *                      example: 178
 *                  orderId:
 *                      type: STRING
 *                      example: "0RD04823698"
 *                  payment:
 *                      type: STRING
 *                      example: "Paid online"
 *                  deliverTo:
 *                      type: STRING
 *                      example: "Tower c, C-5986,Floor 13, Police line 2"
 *                  orderPlaced:
 *                      type: STRING
 *                      example: "placed on sun,26 May’24, 1:15 PM"
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

module.exports = router;
