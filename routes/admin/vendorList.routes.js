const VendorListController = require('../../controller/vendorList.controller');
var express = require('express');

var router = express.Router();

router.get('/getVendorLists', VendorListController.getAllVendorLists);
/**
 * @swagger
 * /api/bworth/getVendorLists:
 *   get:
 *      description: Used to get all vendor lists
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
router.get('/getVendorListById', VendorListController.vendorListById);
/**
 * @swagger
 * /api/bworth/getVendorListById:
 *   get:
 *      description: Use to get vendor list details by userId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: id
 *            description: The vendor list to fetch details for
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

router.post('/addVendorList', VendorListController.addVendorList);
/**
 * @swagger
 * /api/bworth/addVendorList:
 *   post:
 *      description: Use to create a new vendor list
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add vendor list
 *            description: Vendor list data
 *            schema:
 *              type: object
 *              required:
 *                 - vendorImage
 *                 - vendorName
 *              properties:
 *                  vendorImage:
 *                      type: STRING
 *                      example: "https://staticg.sportskeeda.com/editor/2023/03/bda84-16779522739911-1920.jpg?w=640"
 *                  vendorName:
 *                      type: STRING
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: Thomas
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

module.exports = router;
