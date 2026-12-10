const walletController = require('../../controller/wallet.controller');
var express = require('express');

var router = express.Router();

router.get('/userwallets', walletController.getAllUserWallet);
/**
 * @swagger
 * /api/bworth/userwallets:
 *   get:
 *      description: Used to get all user Wallet
 *      tags:
 *          - Wallet
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

router.post('/userwallet', walletController.addUserWallet);
/**
 * @swagger
 * /api/bworth/userwallet:
 *   post:
 *      description: Use to create new user wallet
 *      tags:
 *          - Wallet
 *      parameters:
 *          - in: body
 *            name: Add brand
 *            description: brand data
 *            schema:
 *              type: object
 *              required:
 *                 - userId
 *                 - activeAmount
 *                 - isActive
 *                 - isBlocked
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
 *                  activeAmount:
 *                      type: FLOAT
 *                      minLength: 1
 *                      maxLength: 1000
 *                      example: 1.0
 *                  isActive:
 *                      type: BOOLEAN
 *                      minLength: 1
 *                      maxLength: 1
 *                      example: 0
 *                  isBlocked:
 *                      type: BOOLEAN
 *                      minLength: 1
 *                      maxLength: 1
 *                      example: 0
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

router.post('/getUserWalletById', walletController.getUserWalletById);
/**
 * @swagger
 * /api/bworth/getUserWalletById:
 *   post:
 *      description: Use to get user wallet detail by userId
 *      tags:
 *          - Wallet
 *      parameters:
 *          - in: body
 *            name: Get User wallet by id
 *            description: Use to get user detail by userId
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

module.exports = router;
