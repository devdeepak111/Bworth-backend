const orderDetailController = require('../../controller/orderDetail.controller');
var express = require('express');
var router = express.Router();

router.get('/getOrderDetail', orderDetailController.getOrderDetail);

/**
 * @swagger
 * /api/bworth/getOrderDetail:
 *   get:
 *      description: Use to get Favourite detail by id
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: loginId
 *            description: Token number to get Favourite detail
 *            required: true
 *            schema:
 *              type: BIGINT
 *              minLength: 1
 *              maxLength: 10000
 *              example: 36
 *          - in: query
 *            name: orderId
 *            description: Token number to get Favourite detail
 *            required: true
 *            schema:
 *              type: STRING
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

router.post('/addOrderDetail', orderDetailController.addOrderDetail);

/**
 * @swagger
 * /api/bworth/addOrderDetail:
 *   post:
 *      description: Use to add a new Drop Token
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add Drop Token
 *            description: Drop Token data
 *            schema:
 *              type: object
 *              required:
 *                 - loginId
 *                 - itemTotal
 *                 - orderImage
 *                 - orderDescription
 *                 - color
 *                 - size
 *                 - quantity
 *                 - price
 *                 - MrpTotal
 *                 - coin
 *                 - billTotal
 *                 - orderId
 *                 - paymentMode
 *                 - deliveryAddress
 *              properties:
 *                  loginId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 36
 *                  itemTotal:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 2
 *                  orderImage:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: http...
 *                  orderDescription:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: abcd
 *                  color:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: black
 *                  size:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: M
 *                  quantity:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 36
 *                  price:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 36
 *                  MrpTotal:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 36
 *                  coin:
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
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: BC12345
 *                  paymentMode:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: paid online
 *                  deliveryAddress:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: abc
 *      responses:
 *          '201':
 *              description: Drop Token created successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

module.exports = router;
