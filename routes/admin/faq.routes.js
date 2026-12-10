const faqController = require('../../controller/faq.controller');
var express = require('express');

var router = express.Router();

router.get('/getFAQs', faqController.getAllFAQs);
/**
 * @swagger
 * /api/bworth/getFAQs:
 *   get:
 *      description: Used to get all FAQs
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
router.get('/getFAQById', faqController.getFAQById);
/**
 * @swagger
 * /api/bworth/getFAQById:
 *   get:
 *      description: Use to get FAQ detail by sellerId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: loginId
 *            description: Token number to get FAQ detail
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

router.post('/addFAQ', faqController.addFAQ);
/**
 * @swagger
 * /api/bworth/addFAQ:
 *   post:
 *      description: Use to add a new FAQ
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add FAQ
 *            description: FAQ data
 *            schema:
 *              type: object
 *              required:
 *                 - description
 *              properties:
 *                  description:
 *                      type: STRING
 *                      example: "The company is committed to protecting user data."
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

module.exports = router;
