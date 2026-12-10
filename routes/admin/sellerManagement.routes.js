const sellerManagementController = require('../../controller/sellerMAnagement.controller');
var express = require('express');
var router = express.Router();


router.get('/getSellerManagements', sellerManagementController.getAllSellerManagements);

/**
 * @swagger
 * /api/bworth/getSellerManagements:
 *   get:
 *      description: Used to get all SellerManagements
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

router.post('/addSellerManagement', sellerManagementController.addSellerManagement);

/**
 * @swagger
 * /api/bworth/addSellerManagement:
 *   post:
 *      description: Use to add a new Seller Management entry
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add Seller Management
 *            description: Seller Management data
 *            schema:
 *              type: object
 *              required:
 *                 - loginId
 *                 - userName
 *                 - quantity
 *                 - weight
 *                 - coins
 *              properties:
 *                  loginId:
 *                      type: BIGINT
 *                      example: 36
 *                  userName:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: "Dev"
 *                  quantity:
 *                      type: BIGINT
 *                      example: 36
 *                  weight:
 *                      type: BIGINT
 *                      example: 10
 *                  coins:
 *                      type: BIGINT
 *                      example: 10
 *      responses:
 *          '201':
 *              description: Seller Management created successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

module.exports = router;
