const buyBackPolicyController = require('../../controller/buyBackPolicy.controller');
var express = require('express');

var router = express.Router();

router.get('/getBuyBackPolicies', buyBackPolicyController.getAllBuyBackPolicies);
/**
 * @swagger
 * /api/bworth/getBuyBackPolicies:
 *   get:
 *      description: Used to get all Buy Back Policies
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
router.get('/getBuyBackPolicyById', buyBackPolicyController.getBuyBackPolicyById);
/**
 * @swagger
 * /api/bworth/getBuyBackPolicyById:
 *   get:
 *      description: Use to get Buy Back Policy detail by sellerId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: loginId
 *            description: Token number to get Buy Back Policy detail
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

router.post('/addBuyBackPolicy', buyBackPolicyController.addBuyBackPolicy);
/**
 * @swagger
 * /api/bworth/addBuyBackPolicy:
 *   post:
 *      description: Use to add a new Buy Back Policy
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add Buy Back Policy
 *            description: Buy Back Policy data
 *            schema:
 *              type: object
 *              required:
 *                 - policyHeading
 *                 - policyDescription
 *              properties:
 *                  policyHeading:
 *                      type: STRING
 *                      example: "Introduction"
 *                  policyDescription:
 *                      type: STRING
 *                      example: "Overview of the company's commitment to buy-back policies"
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

module.exports = router;
