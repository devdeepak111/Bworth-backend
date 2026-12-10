const userController = require('../../controller/user.controller');
var express = require('express');

var router = express.Router();

router.get('/users', userController.getAllUser);

/**
 * @swagger
 * /api/bworth/users:
 *   get:
 *      description: Used to get all users
 *      tags:
 *          - Users
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

router.post('/user', userController.addUser);
/**
 * @swagger
 * /api/bworth/user:
 *   post:
 *      description: Use to create new User
 *      tags:
 *          - Users
 *      parameters:
 *          - in: body
 *            name: Add User
 *            description: User data
 *            schema:
 *              type: object
 *              required:
 *                 - userId
 *                 - mobileNumber
 *                 - email
 *                 - userTypeId
 *                 - gender
 *                 - accessToken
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
 *                  mobileNumber:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 9999999999
 *                      example: 9988776655
 *                  email:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 1000
 *                      example: hari_krishna@mail.com
 *                  userTypeId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 12
 *                  gender:
 *                      type: string
 *                      minLength: 1
 *                      maxLength: 1000
 *                      example: Male
 *                  accessToken:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 1000
 *                      example: a24dsrrg45hdt5645fghgdd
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

router.post('/getUserById', userController.getUserById);
/**
 * @swagger
 * /api/bworth/getUserById:
 *   post:
 *      description: Use to get user detail by userId
 *      tags:
 *          - Users
 *      parameters:
 *          - in: body
 *            name: Get User by id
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

router.post('/getUserAddressById', userController.getUserAddressById);
/**
 * @swagger
 * /api/bworth/getUserAddressById:
 *   post:
 *      description: Use to get user Address detail by userId
 *      tags:
 *          - Users
 *      parameters:
 *          - in: body
 *            name: Get User Address by id
 *            description: Use to get user Address detail by userId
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

router.get('/useraddresses', userController.getAllUserAddress);
/**
 * @swagger
 * /api/bworth/useraddresses:
 *   get:
 *      description: Used to get all users
 *      tags:
 *          - Users
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

router.post('/getUserMasterById', userController.getUserMasterById);
/**
 * @swagger
 * /api/bworth/getUserMasterById:
 *   post:
 *      description: Use to get user Address detail by userId
 *      tags:
 *          - Users
 *      parameters:
 *          - in: body
 *            name: Get User Address by id
 *            description: Use to get user Address detail by userId
 *            schema:
 *              type: object
 *              required:
 *                 - userTypeId
 *              properties:
 *                  userTypeId:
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

router.get('/usertypes', userController.getAllUsertype);
/**
 * @swagger
 * /api/bworth/usertypes:
 *   get:
 *      description: Used to get all user Masters
 *      tags:
 *          - Users
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

router.post('/useraddress', userController.addUserAddress);
/**
 * @swagger
 * /api/bworth/useraddress:
 *   post:
 *      description: Use to create new User Address
 *      tags:
 *          - Users
 *      parameters:
 *          - in: body
 *            name: Add User Address
 *            description: User Address data
 *            schema:
 *              type: object
 *              required:
 *                 - userId
 *                 - userAddressId
 *                 - address
 *                 - street
 *                 - city
 *                 - state
 *                 - landmark
 *                 - isActive
 *                 - isPrimary
 *                 - alias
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
 *                  userAddressId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  address:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 1000
 *                      example: adarsh 
 *                  city:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: haldwani
 *                  state:
 *                      type: string
 *                      minLength: 1
 *                      maxLength: 1000
 *                      example: uttarakhand
 *                  landmark:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 1000
 *                      example: btm 
 *                  isActive:
 *                      type: BOOLEAN
 *                      minLength: 1
 *                      maxLength: 1
 *                      example: 0
 *                  isPrimary:
 *                      type: BOOLEAN
 *                      minLength: 1
 *                      maxLength: 1
 *                      example: 0
 *                  alias:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 1000
 *                      example: bm 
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


router.post('/usertype', userController.addUserType);
/**
 * @swagger
 * /api/bworth/usertype:
 *   post:
 *      description: Use to create new User Master
 *      tags:
 *          - Users
 *      parameters:
 *          - in: body
 *            name: Add User Master
 *            description: User Master data
 *            schema:
 *              type: object
 *              required:
 *                 - userTypeId
 *                 - userTypeName
 *                 - isActive
 *                 - createdAt
 *                 - updatedAt
 *                 - createdBy
 *                 - updatedBy
 *              properties:
 *                  userTypeId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  userTypeName:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 1000
 *                      example: adarsh 
 *                  isActive:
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
module.exports = router;
