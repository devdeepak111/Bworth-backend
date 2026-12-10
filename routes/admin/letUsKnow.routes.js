const letUsKnowController = require('../../controller/letUsKnow.controller');
var express = require('express');

var router = express.Router();

router.get('/getLetUsKnow', letUsKnowController.getAllLetUsKnow);
/**
 * @swagger
 * /api/bworth/getLetUsKnow:
 *   get:
 *      description: Used to get all Let Us Know data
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
router.get('/getLetUsKnowById', letUsKnowController.getLetUsKnowById);
/**
 * @swagger
 * /api/bworth/getLetUsKnowById:
 *   get:
 *      description: Use to get Let Us Know data by id
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: loginId
 *            description: Token number to get Let Us Know data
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

router.post('/addLetUsKnow', letUsKnowController.addLetUsKnow);
/**
 * @swagger
 * /api/bworth/addLetUsKnow:
 *   post:
 *      description: Use to add new Let Us Know data
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add Let Us Know data
 *            description: Let Us Know data
 *            schema:
 *              type: object
 *              required:
 *                 - loginId
 *                 - userImage
 *                 - userName
 *              properties:
 *                  loginId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 36
 *                  userImage:
 *                      type: STRING
 *                      example: "https://www.elegantthemes.com/blog/wp-content/uploads/2015/02/custom-trackable-short-url-feature.png"
 *                  userName:
 *                      type: STRING
 *                      example: "John Smith"
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

module.exports = router;
