const newCollectionController = require('../../controller/newCollection.controller');
var express = require('express');

var router = express.Router();

router.get('/getNewCollections', newCollectionController.getAllNewCollections);
/**
 * @swagger
 * /api/bworth/getNewCollections:
 *   get:
 *      description: Used to get all New Collections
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
router.get('/getNewCollectionById', newCollectionController.getNewCollectionById);
/**
 * @swagger
 * /api/bworth/getNewCollectionById:
 *   get:
 *      description: Use to get New Collection detail by collectionId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: collectionId
 *            description: Collection ID to get New Collection detail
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

router.post('/addNewCollection', newCollectionController.addNewCollection);
/**
 * @swagger
 * /api/bworth/addNewCollection:
 *   post:
 *      description: Use to add a new New Collection
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add New Collection
 *            description: New Collection data
 *            schema:
 *              type: object
 *              required:
 *                 - productImage
 *                 - productType
 *                 - categoryType
 *              properties:
 *                  productImage:
 *                      type: STRING
 *                      example: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRg_27mHZ2xamSymR3ic7t9uGTbCXjcCfLjA&s"
 *                  productType:
 *                      type: STRING
 *                      example: "KurtaSet"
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

module.exports = router;
