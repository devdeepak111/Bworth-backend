const privacyPolicyController = require('../../controller/privacyPolicy.controller');
var express = require('express');

var router = express.Router();

router.get('/getPrivacyPolicies', privacyPolicyController.getAllPrivacyPolicies);
/**
 * @swagger
 * /api/bworth/getPrivacyPolicies:
 *   get:
 *      description: Used to get all Privacy Policies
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
router.get('/getPrivacyPolicyById', privacyPolicyController.getPrivacyPolicyById);
/**
 * @swagger
 * /api/bworth/getPrivacyPolicyById:
 *   get:
 *      description: Use to get Privacy Policy detail by sellerId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: loginId
 *            description: Token number to get Privacy Policy detail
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

router.post('/addPrivacyPolicy', privacyPolicyController.addPrivacyPolicy);
/**
 * @swagger
 * /api/bworth/addPrivacyPolicy:
 *   post:
 *      description: Use to add a new Privacy Policy
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add Privacy Policy
 *            description: Privacy Policy data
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
 *                      example: " Overview of the company's commitment to privacy"
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

module.exports = router;
