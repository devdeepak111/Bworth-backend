const myOrderController = require('../../controller/myOrder.controller');
var express = require('express');

var router = express.Router();

router.get('/getMyOrders', myOrderController.getAllMyOrders);
/**
 * @swagger
 * /api/bworth/getMyOrders:
 *   get:
 *      description: Used to get all My Orders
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
router.get('/getMyOrderById', myOrderController.getMyOrderById);
/**
 * @swagger
 * /api/bworth/getMyOrderById:
 *   get:
 *      description: Use to get My Order detail by loginId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: loginId
 *            description: Token number to get My Order detail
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

router.post('/addMyOrder', myOrderController.addMyOrder);
/**
 * @swagger
 * /api/bworth/addMyOrder:
 *   post:
 *      description: Use to add a new My Order
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add My Order
 *            description: My Order data
 *            schema:
 *              type: object
 *              required:
 *                 - loginId
 *                 - confirmation          
 *                 - description
 *                 - orderAmount
 *                 - orderDate
 *                 - orderTime
 *                 - orderImage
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
 *                  description:
 *                      type: STRING
 *                      example: "Arrived in 15 minutes"
 *                  orderAmount:
 *                      type: DECIMAL
 *                      example: 178
 *                  orderDate:
 *                      type: STRING
 *                      example: "26 May"
 *                  orderTime:
 *                      type: STRING
 *                      example: "1:15Pm"
 *                  orderImage:
 *                      type: array
 *                      items:
 *                        type: STRING
 *                      example: ["https://www.elegantthemes.com/blog/wp-content/uploads/2015/02/custom-trackable-short-url-feature.png", "https://www.elegantthemes.com/blog/wp-content/uploads/2015/02/custom-trackable-short-url-feature.png"]
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

module.exports = router;
