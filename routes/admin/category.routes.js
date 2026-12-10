const categoryController = require('../../controller/category.controller');
var express = require('express');

var router = express.Router();

router.get('/categories', categoryController.getAllCategory);
/**
 * @swagger
 * /api/bworth/categories:
 *   get:
 *      description: Used to get all categories
 *      tags:
 *          - Categories
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */
router.post('/getcategoryById', categoryController.getCategoryById);
/**
 * @swagger
 * /api/bworth/getcategoryById:
 *   post:
 *      description: Use to get Categories by categoryId
 *      tags:
 *          - Categories
 *      parameters:
 *          - in: body
 *            name: Get Categories by id
 *            description: Use to get Categories by categoryId
 *            schema:
 *              type: object
 *              required:
 *                 - categoryId
 *              properties:
 *                  categoryId:
 *                      type: STRING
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

router.get('/subcategories', categoryController.getAllSubCategory);
/**
 * @swagger
 * /api/bworth/subcategories:
 *   get:
 *      description: Used to get all subcategories
 *      tags:
 *          - Categories
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */
router.post('/getsubcategoryById', categoryController.getSubCategoryById);
/**
 * @swagger
 * /api/bworth/getsubcategoryById:
 *   post:
 *      description: Use to get SubCategories by categoryId
 *      tags:
 *          - Categories
 *      parameters:
 *          - in: body
 *            name: Get SubCategories by id
 *            description: Use to get SubCategories by categoryId
 *            schema:
 *              type: object
 *              required:
 *                 - categoryId
 *              properties:
 *                  categoryId:
 *                      type: STRING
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



router.get(
  '/subsubcategories',
  categoryController.getAllSubSubCategory
);
/**
 * @swagger
 * /api/bworth/subsubcategories:
 *   get:
 *      description: Used to get all subsubcategories
 *      tags:
 *          - Categories
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */
router.post('/getsubsubcategoryById', categoryController.getSubSubCategoryById);
/**
 * @swagger
 * /api/bworth/getsubsubcategoryById:
 *   post:
 *      description: Use to get SubSubCategories by categoryId
 *      tags:
 *          - Categories
 *      parameters:
 *          - in: body
 *            name: Get SubSubCategories by id
 *            description: Use to get SubSubCategories by categoryId
 *            schema:
 *              type: object
 *              required:
 *                 - categoryId
 *              properties:
 *                  categoryId:
 *                      type: STRING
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




router.get(
  '/supercategories',
  categoryController.getAllSuperCategory
);
/**
 * @swagger
 * /api/bworth/supercategories:
 *   get:
 *      description: Used to get all supercategories
 *      tags:
 *          - Categories
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */
router.post('/getsupercategoryById', categoryController.getSuperCategoryById);
/**
 * @swagger
 * /api/bworth/getsupercategoryById:
 *   post:
 *      description: Use to get SuperCategories by categoryId
 *      tags:
 *          - Categories
 *      parameters:
 *          - in: body
 *            name: Get SuperCategories by id
 *            description: Use to get SuperCategories by categoryId
 *            schema:
 *              type: object
 *              required:
 *                 - categoryId
 *              properties:
 *                  categoryId:
 *                      type: STRING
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





router.post('/category', categoryController.addCategory);
/**
 * @swagger
 * /api/bworth/category:
 *   post:
 *      description: Use to create new Categorie
 *      tags:
 *          - Categories
 *      parameters:
 *          - in: body
 *            name: Add Categorie
 *            description: Categorie data
 *            schema:
 *              type: object
 *              required:
 *                 - categoryId
 *                 - categoryName
 *                 - parentCategoryId
 *                 - isActive
 *                 - parentCategoryName
 *                 - createdAt
 *                 - updatedAt
 *                 - createdBy
 *                 - updatedBy
 *              properties:
 *                  categoryId:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  categoryName:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 1000
 *                      example: nike
 *                  parentCategoryId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 1000
 *                      example: 1
 *                  isActive:
 *                      type: BOOLEAN
 *                      minLength: 1
 *                      maxLength: 1
 *                      example: 1
 *                  parentCategoryName:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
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


router.post('/subcategory', categoryController.addSubCategory);
/**
 * @swagger
 * /api/bworth/subcategory:
 *   post:
 *      description: Use to create new subcategory
 *      tags:
 *          - Categories
 *      parameters:
 *          - in: body
 *            name: Add subcategory
 *            description: subcategory data
 *            schema:
 *              type: object
 *              required:
 *                 - categoryId
 *                 - categoryName
 *                 - parentCategoryId
 *                 - parentCategoryName
 *                 - isActive
 *                 - createdAt
 *                 - updatedAt
 *                 - createdBy
 *                 - updatedBy
 *              properties:
 *                  categoryId:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  categoryName:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 1000
 *                      example: nike
 *                  parentCategoryId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 1000
 *                      example: 1
 *                  parentCategoryName:
 *                      type: STRING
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

router.post('/subsubcategory', categoryController.addSubSubCategory);
/**
 * @swagger
 * /api/bworth/subsubcategory:
 *   post:
 *      description: Use to create new subsubcategory
 *      tags:
 *          - Categories
 *      parameters:
 *          - in: body
 *            name: Add subsubcategory
 *            description: subsubcategory data
 *            schema:
 *              type: object
 *              required:
 *                 - categoryId
 *                 - categoryName
 *                 - parentCategoryId
 *                 - parentCategoryName
 *                 - createdAt
 *                 - updatedAt
 *                 - createdBy
 *                 - updatedBy
 *              properties:
 *                  categoryId:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  categoryName:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 1000
 *                      example: nike
 *                  parentCategoryId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 1000
 *                      example: 1
 *                  parentCategoryName:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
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

router.post('/supercategory', categoryController.addSuperCategory);
/**
 * @swagger
 * /api/bworth/supercategory:
 *   post:
 *      description: Use to create new supercategory
 *      tags:
 *          - Categories
 *      parameters:
 *          - in: body
 *            name: Add supercategory
 *            description: supercategory data
 *            schema:
 *              type: object
 *              required:
 *                 - categoryId
 *                 - categoryName
 *                 - isActive
 *                 - createdAt
 *                 - updatedAt
 *                 - createdBy
 *                 - updatedBy
 *              properties:
 *                  categoryId:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1
 *                  categoryName:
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


module.exports = router;
