const youMayLikeController = require('../../controller/youMayLike.controller');
var express = require('express');

var router = express.Router();

router.get('/getYouMayLikes', youMayLikeController.getAllYouMayLikes);
/**
 * @swagger
 * /api/bworth/getYouMayLikes:
 *   get:
 *      description: Used to get all You May Like items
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
router.get('/getYouMayLikeById', youMayLikeController.getYouMayLikeById);
/**
 * @swagger
 * /api/bworth/getYouMayLikeById:
 *   get:
 *      description: Use to get You May Like detail by sellerId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: id
 *            description: Token number to get You May Like detail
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

router.post('/addYouMayLike', youMayLikeController.addYouMayLike);
/**
 * @swagger
 * /api/bworth/addYouMayLike:
 *   post:
 *      description: Use to add a new You May Like item
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add You May Like
 *            description: You May Like data
 *            schema:
 *              type: object
 *              required:
 *                 - productImage
 *                 - productName
 *                 - productDescription
 *                 - price
 *                 - favourite
 *              properties:
 *                  productImage:
 *                      type: STRING
 *                      example: "https://staticg.sportskeeda.com/editor/2023/03/bda84-16779522739911-1920.jpg?w=640"
 *                  productName:
 *                      type: STRING
 *                      example: 21WN
 *                  productDescription:
 *                      type: STRING
 *                      example: reversible angora cardigan
 *                  price:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1200
 *                  favourite:
 *                      type: BOOLEAN
 *                      minLength: 1
 *                      maxLength: 1
 *                      example: true
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

module.exports = router;
