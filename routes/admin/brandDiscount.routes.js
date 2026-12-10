const brandDiscountController = require('../../controller/brandDiscount.controller');
var express = require('express');

var router = express.Router();

router.get('/getBrandDiscount', brandDiscountController.getAllBrandDiscount);
/**
 * @swagger
 * /api/bworth/getBrandDiscount:
 *   get:
 *      description: Used to get all Brand Discounts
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
router.get('/getBrandDiscountById', brandDiscountController.getBrandDiscountById);
/**
 * @swagger
 * /api/bworth/getBrandDiscountById:
 *   get:
 *      description: Use to get Brand Discount detail by brandId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: brandId
 *            description: Brand ID to get Brand Discount detail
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

router.post('/addBrandDiscount', brandDiscountController.addBrandDiscount);
/**
 * @swagger
 * /api/bworth/addBrandDiscount:
 *   post:
 *      description: Use to add a new Brand Discount
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add Brand Discount
 *            description: Brand Discount data
 *            schema:
 *              type: object
 *              required:
 *                 - brandId
 *                 - brandDiscount
 *                 - isActive
 *                 - createdAt
 *                 - updatedAt
 *                 - createdBy
 *                 - updatedBy
 *              properties:
 *                  brandId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  brandDiscount:
 *                      type: STRING
 *                      example: "20% discount"
 *                  isActive:
 *                      type: BOOLEAN
 *                      minLength: 1
 *                      maxLength: 1
 *                      example: 1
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
