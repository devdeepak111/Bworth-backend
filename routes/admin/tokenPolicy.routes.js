const tokenPolicyController = require('../../controller/tokenPolicy.controller');
var express = require('express');

var router = express.Router();

router.get('/getTokenPolicies', tokenPolicyController.getAllTokenPolicies);
/**
 * @swagger
 * /api/bworth/getTokenPolicies:
 *   get:
 *      description: Used to get all Token Policies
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
router.get('/getTokenPolicyById', tokenPolicyController.getTokenPolicyById);
/**
 * @swagger
 * /api/bworth/getTokenPolicyById:
 *   get:
 *      description: Use to get Token Policy detail by sellerId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: loginId
 *            description: Token number to get Token Policy detail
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

router.post('/addTokenPolicy', tokenPolicyController.addTokenPolicy);
/**
 * @swagger
 * /api/bworth/addTokenPolicy:
 *   post:
 *      description: Use to add a new Token Policy
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add Token Policy
 *            description: Token Policy data
 *            schema:
 *              type: object
 *              required:
 *                 - policyDescription
 *              properties:
 *                  policyDescription:
 *                      type: STRING
 *                      example: "Detailed policies regarding token expiration, usage, and earning methods."
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

module.exports = router;
