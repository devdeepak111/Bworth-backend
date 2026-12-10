const orderStatusController = require('../../controller/orderStatus.controller');
var express = require('express');

var router = express.Router();
router.get('/getAllOrderStatus', orderStatusController.getAllOrderStatus);
/**
 * @swagger
 * /api/bworth/getAllOrderStatus:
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
router.post('/getOrderStatus', orderStatusController.getOrderStatus);
/**
 * @swagger
 * /api/sbworth/getOrderStatus:
 *   post:
 *     description: Use to get order status based on loginId and orderId
 *     tags:
 *       - Application
 *     parameters:
 *       - in: body
 *         name: OrderStatus Filter
 *         description: Filter data for retrieving order statuses
 *         schema:
 *           type: object
 *           required:
 *             - loginId
 *             - orderId
 *           properties:
 *             loginId:
 *               type: BIGINT
 *               example: 1
 *             orderId:
 *               type: STRING
 *               example: "BEWQ1234"
 *     responses:
 *       '200':
 *         description: A list of matching OrderStatus records
 *       '400':
 *         description: Bad request
 *       '500':
 *         description: Internal server error
 */


router.post('/addOrderStatus', orderStatusController.addOrderStatus);
/**
 * @swagger
 * /api/bworth/addOrderStatus:
 *   post:
 *      description: Use to add a new Transaction List
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add Transaction List
 *            description: Transaction List data
 *            schema:
 *              type: object
 *              required:
 *                 - loginId
 *                 - orderId
 *                 - orderStatus
 *              properties:
 *                  loginId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  orderId:
 *                      type: STRING
 *                      example: "BEWQ1234"
 *                  orderStatus:
 *                      type: STRING
 *                      example: "Confirms"
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

module.exports = router;
