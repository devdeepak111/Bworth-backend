const tokenTransactionController = require('../../controller/tokenTransaction.controller');
var express = require('express');

var router = express.Router();

router.get('/getTokenTransactions', tokenTransactionController.getAllTokenTransactions);
/**
 * @swagger
 * /api/bworth/getTokenTransactions:
 *   get:
 *      description: Used to get all Token Transactions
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
router.get('/getTokenTransactionById', tokenTransactionController.getTokenTransactionById);
/**
 * @swagger
 * /api/bworth/getTokenTransactionById:
 *   get:
 *      description: Use to get Token Transaction detail by loginId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: loginId
 *            description: Token number to get Token Transaction detail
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

router.post('/addTokenTransaction', tokenTransactionController.addTokenTransaction);
/**
 * @swagger
 * /api/bworth/addTokenTransaction:
 *   post:
 *      description: Use to add a new Token Transaction
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add Token Transaction
 *            description: Token Transaction data
 *            schema:
 *              type: object
 *              required:
 *                 - loginId
 *                 - transactionCode 
 *                 - description
 *                 - address
 *                 - dateTime
 *              properties:
 *                  loginId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  transactionCode:
 *                      type: STRING
 *                      example: "BW11OHP01"
 *                  description:
 *                      type: STRING
 *                      example: "Lorem ipsum dolor sit amet consectetur. Elit pellentesque aliquam habitant venenatis. Mauris massa risus maecenas mauris tortor sed lacinia nunc."
 *                  address:
 *                      type: STRING
 *                      example: "Rajnagar, extension, near shiv mandir kwdc. "
 *                  dateTime:
 *                      type: STRING
 *                      example: "Today, 11, May,2024"
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

module.exports = router;
