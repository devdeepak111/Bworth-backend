const historyController = require('../../controller/history.controller');
var express = require('express');

var router = express.Router();

router.get('/orderhistories', historyController.getAllOrderHistory);
/**
 * @swagger
 * /api/bworth/orderhistories:
 *   get:
 *      description: Used to get all orderhistories
 *      tags:
 *          - History
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

router.get('/wallethistories', historyController.getAllWalletHistory);
/**
 * @swagger
 * /api/bworth/wallethistories:
 *   get:
 *      description: Used to get all wallethistories
 *      tags:
 *          - History
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */
router.post('/getOrderHistoryById', historyController.OrderHistoryById);
/**
 * @swagger
 * /api/bworth/getOrderHistoryById:
 *   post:
 *      description: Use to get order history by userId
 *      tags:
 *          - History
 *      parameters:
 *          - in: body
 *            name: Get order history by id
 *            description: Use to get order history by userId
 *            schema:
 *              type: object
 *              required:
 *                 - orderId
 *              properties:
 *                  orderId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

router.post('/getWalletHistoryById', historyController.WalletHistoryById);
/**
 * @swagger
 * /api/bworth/getWalletHistoryById:
 *   post:
 *      description: Use to get wallet history by userId
 *      tags:
 *          - History
 *      parameters:
 *          - in: body
 *            name: Get wallet history by id
 *            description: Use to get wallet history by userId
 *            schema:
 *              type: object
 *              required:
 *                 - userId
 *              properties:
 *                  userId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */


router.post('/orderhistory', historyController.addOrderHistory);
/**
 * @swagger
 * /api/bworth/orderhistory:
 *   post:
 *      description: Use to create new orderhistory
 *      tags:
 *          - History
 *      parameters:
 *          - in: body
 *            name: Add brand
 *            description: brand data
 *            schema:
 *              type: object
 *              required:
 *                 - orderId
 *                 - userId
 *                 - orderStatus
 *                 - orderAmount
 *                 - paymentAmount
 *                 - itemsPurcahsed
 *                 - walletAmount
 *                 - createdAt
 *                 - updatedAt
 *                 - createdBy
 *                 - updatedBy
 *              properties:
 *                  orderId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  userId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  orderStatus:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 1000
 *                      example: nike
 *                  orderAmount:
 *                      type: FLOAT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1.0
 *                  paymentAmount:
 *                      type: FLOAT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1.0
 *                  itemsPurcahsed:
 *                      type: JSON
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 
 *                  walletAmount:
 *                      type: FLOAT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1.0
 *                  createdBy:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  updatedBy:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

router.post('/wallethistory', historyController.addWalletHistory);
/**
 * @swagger
 * /api/bworth/wallethistory:
 *   post:
 *      description: Use to create new wallethistory
 *      tags:
 *          - History
 *      parameters:
 *          - in: body
 *            name: Add brand
 *            description: brand data
 *            schema:
 *              type: object
 *              required:
 *                 - userId
 *                 - txnId
 *                 - txnType
 *                 - sourceType
 *                 - sourceTypeId
 *                 - createdAt
 *                 - updatedAt
 *                 - createdBy
 *                 - updatedBy
 *              properties:
 *                  userId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  txnId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  txnType:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 1000
 *                      example: nike
 *                  sourceType:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: asa
 *                  sourceTypeId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  createdBy:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  updatedBy:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */


module.exports = router;
