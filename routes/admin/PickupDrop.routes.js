const PickupDropController = require('../../controller/PickupDrop.controller');
var express = require('express');

var router = express.Router();

router.get('/getPickupDrops', PickupDropController.getAllPickupDrop);
/**
 * @swagger
 * /api/bworth/getPickupDrops:
 *   get:
 *      description: Used to get all otp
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
router.get('/getPickupDropById', PickupDropController.getPickupDropById);
/**
 * @swagger
 * /api/bworth/getPickupDropById:
 *   get:
 *      description: Use to get user Address detail by userId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: loginId
 *            description: ID used to get user Address detail
 *            required: true
 *            schema:
 *              type: BIGINT
 *              example: 1
 *      responses:
 *          '200':
 *              description: Resource retrieved successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

router.post('/addPickupDrop', PickupDropController.addPickupDrop);
/**
 * @swagger
 * /api/bworth/addPickupDrop:
 *   post:
 *      description: Use to create new otp
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add brand
 *            description: brand data
 *            schema:
 *              type: object
 *              required:
 *                 - loginId
 *                 - pickup
 *                 - drop
 *              properties:
 *                  loginId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  pickup:
 *                      type: string
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  drop:
 *                      type: string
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
