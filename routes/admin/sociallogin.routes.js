const socialLoginController = require('../../controller/sociallogin.controller');
var express = require('express');

var router = express.Router();

router.get('/getSocialLogins', socialLoginController.getAllSocialLoginLog);
/**
 * @swagger
 * /api/bworth/getSocialLogins:
 *   get:
 *      description: Used to get all social logins
 *      tags:
 *          - Application
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

router.get('/getSocialLoginById', socialLoginController.SocialLoginById);
/**
 * @swagger
 * /api/bworth/getSocialLoginById:
 *   get:
 *      description: Use to get social login details by userId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: id
 *            description: The full name to get social login details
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


router.post('/addSocialLogin', socialLoginController.addSocialLoginLogs);
/**
 * @swagger
 * /api/bworth/addSocialLogin:
 *   post:
 *      description: Use to create new social login
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add social login
 *            description: Social login data
 *            schema:
 *              type: object
 *              required:
 *                 - loginId
 *                 - fullname
 *                 - email 
 *                 - image
 *              properties:
 *                  loginId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 36
 *                  fullname:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: deepak
 *                  email:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: deepak12@gmail.com
 *                  image:
 *                      type: STRING
 *                      example: "https://staticg.sportskeeda.com/editor/2023/03/bda84-16779522739911-1920.jpg?w=640"
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

module.exports = router;
