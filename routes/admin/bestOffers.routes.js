const bestOffersController = require('../../controller/bestOffers.controller');
var express = require('express');

var router = express.Router();

router.get('/getBestOffers', bestOffersController.getAllBestOffers);
/**
 * @swagger
 * /api/bworth/getBestOffers:
 *   get:
 *      description: Used to get all Best Offers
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
router.get('/getBestOfferById', bestOffersController.getBestOfferById);
/**
 * @swagger
 * /api/bworth/getBestOfferById:
 *   get:
 *      description: Use to get Best Offer detail by offerId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: offerId
 *            description: Offer ID to get Best Offer detail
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

router.post('/addBestOffer', bestOffersController.addBestOffer);
/**
 * @swagger
 * /api/bworth/addBestOffer:
 *   post:
 *      description: Use to add a new Best Offer
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add Best Offer
 *            description: Best Offer data
 *            schema:
 *              type: object
 *              required:
 *                 - offerImage
 *                 - discount
 *                 - categoryType
 *              properties:
 *                  offerImage:
 *                      type: STRING
 *                      example: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRg_27mHZ2xamSymR3ic7t9uGTbCXjcCfLjA&s"
 *                  discount:
 *                      type: STRING
 *                      example: "Offer Name"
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
