const orderTrackingController = require('../../controller/orderTracking.controller');
var express = require('express');

var router = express.Router();

router.get('/getOrderTrackings', orderTrackingController.getAllOrderTrackings);
/**
 * @swagger
 * /api/bworth/getOrderTrackings:
 *   get:
 *      description: Used to get all Order Trackings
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
router.get('/getOrderTrackingById', orderTrackingController.getOrderTrackingById);
/**
 * @swagger
 * /api/bworth/getOrderTrackingById:
 *   get:
 *      description: Use to get Order Tracking detail by orderId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: loginId
 *            description: Token number to get Order Tracking detail
 *            required: true
 *            schema:
 *              type: BIGINT
 *              minLength: 1
 *              maxLength: 10000
 *              example: 36
 *          - in: query
 *            name: orderId
 *            description: Token number to get Order Tracking detail
 *            required: true
 *            schema:
 *              type: STRING
 *              minLength: 1
 *              maxLength: 10000
 *              example: IDHJDO9003
 *      responses:
 *          '200':
 *              description: Resource fetched successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

router.post('/addOrderTracking', orderTrackingController.addOrderTracking);
/**
 * @swagger
 * /api/bworth/addOrderTracking:
 *   post:
 *      description: Use to add a new Order Tracking
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add Order Tracking
 *            description: Order Tracking data
 *            schema:
 *              type: object
 *              required:
 *                 - loginId
 *                 - orderNo
 *                 - orderId
 *                 - orderedOn
 *              properties:
 *                  loginId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 36
 *                  orderNo:
 *                      type: STRING
 *                      example: "#13436656789977"
 *                  orderId:
 *                      type: STRING
 *                      example: IDHJDO9003
 *                  orderedOn:
 *                      type: STRING
 *                      example: 13-05-2024
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

module.exports = router;
