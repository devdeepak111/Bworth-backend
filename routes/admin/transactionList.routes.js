const transactionListController = require('../../controller/transactionList.controller');
var express = require('express');

var router = express.Router();

router.get('/getTransactionLists', transactionListController.getAllTransactionLists);
/**
 * @swagger
 * /api/bworth/getTransactionLists:
 *   get:
 *      description: Used to get all Transaction Lists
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
router.post('/getTransactionListById', transactionListController.getTransactionListById);
/**
 * @swagger
 * /api/bworth/getTransactionListById:
 *   post:
 *      description: Use to get Transaction List detail by sellerId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Get Brands by id
 *            description: Use to get user Address detail by userId
 *            schema:
 *              type: object
 *              required:
 *                 - loginId
 *              properties:
 *                  loginId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *      responses:
 *          '200':
 *              description: Resource fetched successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */


router.post('/addTransactionList', transactionListController.addTransactionList);
/**
 * @swagger
 * /api/sbworth/addTransactionList:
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
 *                 - transactionDescription
 *                 - transactionAmount
 *                 - additional
 *                 - apply
 *              properties:
 *                  loginId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  orderId:
 *                      type: STRING
 *                      example: "AS1232"
 *                  transactionDescription:
 *                      type: STRING
 *                      example: "Cashback Earned"
 *                  transactionAmount:
 *                      type: BIGINT
 *                      example: 100
 *                  additional:
 *                      type: STRING
 *                      example: "+"
 *                  apply:
 *                      type: STRING
 *                      example: "true"
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

module.exports = router;
