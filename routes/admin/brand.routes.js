const brandController = require('../../controller/brand.controller');
var express = require('express');

var router = express.Router();

router.get('/brands', brandController.getAllBrand);
/**
 * @swagger
 * /api/bworth/brands:
 *   get:
 *      description: Used to get all brands
 *      tags:
 *          - Brands
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */
router.post('/getBrandById', brandController.getBrandsById);
/**
 * @swagger
 * /api/bworth/getBrandById:
 *   post:
 *      description: Use to get user Address detail by userId
 *      tags:
 *          - Brands
 *      parameters:
 *          - in: body
 *            name: Get Brands by id
 *            description: Use to get user Address detail by userId
 *            schema:
 *              type: object
 *              required:
 *                 - brandId
 *              properties:
 *                  brandId:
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


router.post('/brand', brandController.addBrand);
/**
 * @swagger
 * /api/bworth/brand:
 *   post:
 *      description: Use to create new brand
 *      tags:
 *          - Brands
 *      parameters:
 *          - in: body
 *            name: Add brand
 *            description: brand data
 *            schema:
 *              type: object
 *              required:
 *                 - brandId
 *                 - brandName
 *                 - brandImage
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
 *                  brandName:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 1000
 *                      example: nike
 *                  brandImage:
 *                      type: string
 *                      minLength: 1
 *                      maxLength: 1000
 *                      example: http:bworth.com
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
