const SavedLocationAddressController = require('../../controller/savedAddress.controller');
var express = require('express');

var router = express.Router();

router.get('/savedLocationAddresss', SavedLocationAddressController.getAllsavedLocationAddress);
/**
 * @swagger
 * /api/bworth/savedLocationAddresss:
 *   get:
 *      description: Used to get all Saved Location Address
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
router.post('/getsavedLocationAddressById', SavedLocationAddressController.savedLocationAddressById);
/**
 * @swagger
 * /api/bworth/getsavedLocationAddressById:
 *   post:
 *      description: Use to get Saved Location Address by savedaddress
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Get Saved Location Address by id
 *            description: Use to get user Address detail by savedaddress
 *            schema:
 *              type: object
 *              required:
 *                 - savedaddress
 *              properties:
 *                  savedaddress:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: Layout-2
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

router.post('/addSavedLocationAddress', SavedLocationAddressController.addsavedLocationAddress);
/**
 * @swagger
 * /api/bworth/addSavedLocationAddress:
 *   post:
 *      description: Use to create new Saved Location Address
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add Saved Location Address
 *            description: Saved Location Address data
 *            schema:
 *              type: object
 *              required:
 *                 - savedaddress
 *                 - isActive
 *                 - createdAt
 *                 - updatedAt
 *                 - createdBy
 *                 - updatedBy
 *              properties:
 *                  savedaddress:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: Layout-2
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
