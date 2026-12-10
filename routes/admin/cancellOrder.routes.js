const cancelOrderController = require('../../controller/cancellOrder.controller');
var express = require('express');
var router = express.Router();

router.get('/getAllCancelOrders', cancelOrderController.getAllCancelOrders);
/**
 * @swagger
 * /api/bworth/getAllCancelOrders:
 *   get:
 *      description: Used to get all Brands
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

router.get('/getCancelOrdersById', cancelOrderController.getAllCancelOrdersById);
/**
 * @swagger
 * /api/bworth/getCancelOrders:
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

router.post('/addCancelOrder', cancelOrderController.addCancelOrder);

/**
 * @swagger
 * /api/bworth/addCancelOrder:
 *   post:
 *      description: Use to add a new Cancel Order
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add Cancel Order
 *            description: Cancel Order data
 *            schema:
 *              type: object
 *              required:
 *                 - loginId
 *                 - orderId
 *                 - cancelAction
 *                 - cancelReason
 *                 - cancelComment
 *              properties:
 *                  loginId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 36
 *                  orderId:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: BW1234
 *                  cancelAction:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: CANCELL
 *                  cancelReason:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: "Price too high"
 *                  cancelComment:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: "Price too high"
 *      responses:
 *          '201':
 *              description: Cancel Order created successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

module.exports = router;
