const chooseSecurityController = require('../../controller/chooseSecurity.controller');
var express = require('express');

var router = express.Router();

router.get('/getChooseSecurity', chooseSecurityController.getAllChooseSecurity);
/**
 * @swagger
 * /api/bworth/getChooseSecurity:
 *   get:
 *      description: Used to get all choose security data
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

router.get('/getChooseSecurityId', chooseSecurityController.getChooseSecurityById);
/**
 * @swagger
 * /api/bworth/getChooseSecurityId:
 *   get:
 *      description: Use to get choose security data by id
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: id
 *            description: Token number to get choose security data
 *            required: true
 *            schema:
 *              type: BIGINT
 *              minLength: 1
 *              maxLength: 10000
 *              example: 36
 *      responses:
 *          '200':
 *              description: Resource fetched successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

router.post('/addChooseSecurity', chooseSecurityController.addChooseSecurity);
/**
 * @swagger
 * /api/bworth/addChooseSecurity:
 *   post:
 *      description: Use to add new choose security data
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add choose security data
 *            description: Choose security data
 *            schema:
 *              type: object
 *              required:
 *                 - description
 *                 - subDescription
 *              properties:
 *                  description:
 *                      type: STRING
 *                      example: "Authentication app "
 *                  subDescription:
 *                      type: STRING
 *                      example: "Recommended . we’ll recommend an app to download if you don’t have one. it will generate a code that you’ll enter when you log in."
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

module.exports = router;
