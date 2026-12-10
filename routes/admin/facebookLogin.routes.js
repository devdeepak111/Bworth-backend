const addFacebookLogin= require('../../controller/facebookLogin.controller');
var express = require('express');

var router = express.Router();

router.post('/addFacebookLogin', addFacebookLogin.addFacebookLogin);
/**
 * @swagger
 * /api/bworth/addFacebookLogin:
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
 *                 - algorithm
 *                 - expires
 *                 - issued_at
 *                 - user_id
 *              properties:
 *                  algorithm:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: HMAC-SHA256
 *                  expires:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1291840400
 *                  issued_at:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 1291836800
 *                  user_id:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 218471
 *      responses:
 *          '200':
 *              description: Favourite added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */
router.delete('/deleteFacebookLogin', addFacebookLogin.deleteAddFacebookLogin);
/**
 * @swagger
 * /api/bworth/deleteFacebookLogin:
 *   delete:
 *     description: Use to delete all Favourites by loginId
 *     tags:
 *       - Application
 *     parameters:
 *       - in: query
 *         name: user_id
 *         description: The loginId to delete Favourites by
 *         required: true
 *         schema:
 *           type: BIGINT
 *           example: 218471
 *     responses:
 *       '200':
 *         description: Favourites deleted successfully
 *       '500':
 *         description: Internal server error
 *       '400':
 *         description: Bad request
 */

module.exports = router;
