const itemController = require('../../controller/item.controller');
var express = require('express');

var router = express.Router();

router.get('/itemdetails', itemController.getItemDetail);
/**
 * @swagger
 * /api/bworth/itemdetails:
 *   get:
 *      description: Used to get all item details
 *      tags:
 *          - Item
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */
router.get('/itemimages', itemController.getItemImage);
/**
 * @swagger
 * /api/bworth/itemimages:
 *   get:
 *      description: Used to get all item images
 *      tags:
 *          - Item
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */
router.post('/itemdetail', itemController.addItemDetail);
/**
 * @swagger
 * /api/bworth/itemdetail:
 *   post:
 *      description: Use to create new Item detail
 *      tags:
 *          - Item
 *      parameters:
 *          - in: body
 *            name: Add item detail
 *            description: brand data
 *            schema:
 *              type: object
 *              required:
 *                 - itemId
 *                 - itemPrice
 *                 - itemDiscountPrice
 *                 - categoryId
 *                 - itemColor
 *                 - itemSize
 *                 - brandId
 *                 - isActive
 *                 - createdAt
 *                 - updatedAt
 *                 - createdBy
 *                 - updatedBy
 *              properties:
 *                  itemId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  itemPrice:
 *                      type: FLOAT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  itemDiscountPrice:
 *                      type: FLOAT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  categoryId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  itemColor:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 1000
 *                      example: nike
 *                  itemSize:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 1000
 *                      example: nike
 *                  brandId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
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
router.post('/getItemDetailById', itemController.ItemDetailById);
/**
 * @swagger
 * /api/bworth/getItemDetailById:
 *   post:
 *      description: Use to get Item detail by userId
 *      tags:
 *          - Item
 *      parameters:
 *          - in: body
 *            name: Get otp by id
 *            description: Use to get user Item detail by userId
 *            schema:
 *              type: object
 *              required:
 *                 - itemId
 *              properties:
 *                  itemId:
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

router.post('/itemimage', itemController.addItemImge);
/**
 * @swagger
 * /api/bworth/itemimage:
 *   post:
 *      description: Use to create new Item image
 *      tags:
 *          - Item
 *      parameters:
 *          - in: body
 *            name: Add item image
 *            description: item image data
 *            schema:
 *              type: object
 *              required:
 *                 - imageId
 *                 - itemId
 *                 - itemImageUrl
 *                 - isActive
 *                 - createdAt
 *                 - updatedAt
 *                 - createdBy
 *                 - updatedBy
 *              properties:
 *                  imageId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  itemId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  itemImageUrl:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 1000
 *                      example: nike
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
router.post('/getItemImageById', itemController.ItemImageById);
/**
 * @swagger
 * /api/bworth/getItemImageById:
 *   post:
 *      description: Use to get Item detail by userId
 *      tags:
 *          - Item
 *      parameters:
 *          - in: body
 *            name: Get otp by id
 *            description: Use to get user Item detail by userId
 *            schema:
 *              type: object
 *              required:
 *                 - imageId
 *              properties:
 *                  imageId:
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
