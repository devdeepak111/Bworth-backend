const passwordSecurityController = require('../../controller/passwordSecurity.controller');
var express = require('express');

var router = express.Router();

router.get('/getPasswordSecurity', passwordSecurityController.getAllPasswordSecurity);
/**
 * @swagger
 * /api/bworth/getPasswordSecurity:
 *   get:
 *      description: Used to get all password security data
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
router.get('/getPasswordSecurityId', passwordSecurityController.getPasswordSecurityById);
/**
 * @swagger
 * /api/bworth/getPasswordSecurityId:
 *   get:
 *      description: Use to get password security data by id
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: id
 *            description: Token number to get password security data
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

router.post('/addPasswordSecurity', passwordSecurityController.addPasswordSecurity);
/**
 * @swagger
 * /api/bworth/addPasswordSecurity:
 *   post:
 *      description: Use to add new password security data
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add password security data
 *            description: password security data
 *            schema:
 *              type: object
 *              required:
 *                 - description
 *              properties:
 *                  description:
 *                      type: STRING
 *                      example: "Change password"
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

module.exports = router;
