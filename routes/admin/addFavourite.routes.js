const addFavouriteController = require('../../controller/addFavourite.controller');
var express = require('express');

var router = express.Router();

router.get('/getAddFavourites', addFavouriteController.getAllAddFavourites);
/**
 * @swagger
 * /api/bworth/getAddFavourites:
 *   get:
 *      description: Used to get all Favourites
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
router.get('/getAddFavouriteById', addFavouriteController.getAddFavouriteById);
/**
 * @swagger
 * /api/bworth/getAddFavouriteById:
 *   get:
 *      description: Use to get Favourite detail by id
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: loginId
 *            description: Token number to get Favourite detail
 *            required: true
 *            schema:
 *              type: BIGINT
 *              minLength: 1
 *              maxLength: 10000
 *              example: 36
 *      responses:
 *          '200':
 *              description: Resource fetched successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

router.post('/addFavourite', addFavouriteController.addFavourite);
/**
 * @swagger
 * /api/bworth/addFavourite:
 *   post:
 *      description: Use to add a new Favourite
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add Favourite
 *            description: Favourite data
 *            schema:
 *              type: object
 *              required:
 *                 - productId
 *                 - loginId
 *                 - favourite
 *              properties:
 *                  productId:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 5
 *                  loginId:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 36
 *                  favourite:
 *                      type: BOOLEAN
 *                      minLength: 1
 *                      maxLength: 1
 *                      example: true
 *      responses:
 *          '200':
 *              description: Favourite added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */
router.delete('/deleteAddFavouritesByLoginId', addFavouriteController.deleteAddFavouritesByLoginId);
/**
 * @swagger
 * /api/bworth/deleteAddFavouritesByLoginId:
 *   delete:
 *     description: Use to delete all Favourites by loginId
 *     tags:
 *       - Application
 *     parameters:
 *       - in: query
 *         name: loginId
 *         description: The loginId to delete Favourites by
 *         required: true
 *         schema:
 *           type: BIGINT
 *           example: 36
 *       - in: query
 *         name: productId
 *         description: The productId to delete Favourites by
 *         required: true
 *         schema:
 *           type: BIGINT
 *           minLength: 1
 *           maxLength: 10000
 *           example: 5
 *     responses:
 *       '200':
 *         description: Favourites deleted successfully
 *       '500':
 *         description: Internal server error
 *       '400':
 *         description: Bad request
 */

module.exports = router;
