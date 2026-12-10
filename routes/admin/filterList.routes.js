const filterListController = require('../../controller/filterList.controller');
var express = require('express');

var router = express.Router();

router.get('/getHomeFilterLists', filterListController.getAllFilterLists);
/**
 * @swagger
 * /api/bworth/getHomeFilterLists:
 *   get:
 *      description: Used to get all Filter Lists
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
router.get('/getFilterListById', filterListController.getFilterListById);
/**
 * @swagger
 * /api/bworth/getFilterListById:
 *   get:
 *      description: Use to get Filter List detail by filterId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: id
 *            description: Token number to get Filter List detail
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

router.post('/addFilterList', filterListController.addFilterList);
/**
 * @swagger
 * /api/bworth/addFilterList:
 *   post:
 *      description: Use to add a new Filter List
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add Filter List
 *            description: Filter List data
 *            schema:
 *              type: object
 *              required:
 *                 - filterName
 *                 - categoryType
 *              properties:
 *                  filterName:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 1000
 *                      example: Hoodie
 *                  categoryType:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 1000
 *                      example: men
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

router.delete('/deleteFilterList', filterListController.deleteFilterList);
/**
 * @swagger
 * /api/bworth/deleteFilterList:
 *   delete:
 *      description: Use to delete a Brand by ID
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: id
 *            description: ID of the brand to delete
 *            required: true
 *            schema: 
 *              type: BIGINT
 *              example: 34
 *      responses:
 *          '200':
 *              description: Resource deleted successfully
 *          '404':
 *              description: Brand not found
 *          '500':
 *              description: Internal server error
 */


module.exports = router;