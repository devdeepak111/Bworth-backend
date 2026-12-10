const productDetailsController = require('../../controller/productDetails.controller');
var express = require('express');

var router = express.Router();

router.delete('/deleteProduct', productDetailsController.deleteProduct);
/**
 * @swagger
 * /api/bworth/deleteProduct:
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


router.get('/getAlProductDetails', productDetailsController.getAlProductDetails);
/**
 * @swagger
 * /api/bworth/getAlProductDetails:
 *   get:
 *      description: Used to get all Product Details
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
router.get('/getAllProductDetails', productDetailsController.getAllProductDetails);
/**
 * @swagger
 * /api/bworth/getAllProductDetails:
 *   get:
 *      description: Used to get all Product Details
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

router.post('/updateFavouriteStatusById', productDetailsController.updateFavouriteStatusById);
/**
 * @swagger
 * /api/bworth/updateFavouriteStatusById:
 *   post:
 *      description: Use to add new Product Details
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add Product Details
 *            description: Product Details data
 *            schema:
 *              type: object
 *              required:
 *                 - id
 *                 - favouriteStatus
 *              properties:
 *                  id:
 *                      type: BIGINT
 *                      minLength: 1
 *                      maxLength: 10000
 *                      example: 5000
 *                  favouriteStatus:
 *                      type: BOOLEAN
 *                      minLength: 1
 *                      maxLength: 1
 *                      example: true
 *                  favourite:
 *                      type: BOOLEAN
 *                      minLength: 1
 *                      maxLength: 1
 *                      example: true
 *      responses:
 *          '200':
 *              description: Favourite status updated successfully
 *          '404':
 *              description: Product not found
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */

router.get('/getProductDetailsById', productDetailsController.getProductDetailsById);
/**
 * @swagger
 * /api/bworth/getProductDetailsById:
 *   get:
 *      description: Use to get Product Details by sellerId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: productId
 *            description: Product id to get details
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
router.get('/getProductBrandDataById', productDetailsController.getProductBrandDataById);
/**
 * @swagger
 * /api/bworth/getProductBrandDataById:
 *   get:
 *      description: Use to get Product Details by sellerId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: Brand
 *            description: Token number to get Product Details
 *            required: true
 *            schema:
 *              type: STRING
 *              minLength: 1
 *              maxLength: 10000
 *              example: NEEL & NED
 *          - in: query
 *            name: loginId
 *            description: Unique identifier for the logged-in user
 *            required: true
 *            schema:
 *              type: STRING
 *              example: 200
 *      responses:
 *          '200':
 *              description: Resource fetched successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */
router.get('/getProductNewCollectionDataById', productDetailsController.getProductNewCollectionDataById);
/**
 * @swagger
 * /api/bworth/getProductNewCollectionDataById:
 *   get:
 *      description: Use to get Product Details by sellerId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: Type
 *            description: Token number to get Product Details
 *            required: true
 *            schema:
 *              type: STRING
 *              minLength: 1
 *              maxLength: 10000
 *              example: KAFTAN
 *          - in: query
 *            name: loginId
 *            description: Unique identifier for the logged-in user
 *            required: true
 *            schema:
 *              type: BIGINT
 *              example: 36
 *      responses:
 *          '200':
 *              description: Resource fetched successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */


router.get('/getProductBestOfferDataById', productDetailsController.getProductBestOfferDataById);
/**
 * @swagger
 * /api/bworth/getProductBestOfferDataById:
 *   get:
 *      description: Use to get Product Details by sellerId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: For
 *            description: Token number to get Product Details
 *            required: true
 *            schema:
 *              type: STRING
 *              minLength: 1
 *              maxLength: 10000
 *              example: WOMEN
 *          - in: query
 *            name: loginId
 *            description: Unique identifier for the logged-in user
 *            required: true
 *            schema:
 *              type: STRING
 *              example: 36
 *      responses:
 *          '200':
 *              description: Resource fetched successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */


router.get('/getProductUnderBWalletDataById', productDetailsController.getProductUnderBWalletDataById);
/**
 * @swagger
 * /api/bworth/getProductUnderBWalletDataById:
 *   get:
 *      description: Use to get Product Details by sellerId
 *      tags:
 *          - Application
 *      parameters:
 *          - in: query
 *            name: For
 *            description: Token number to get Product Details
 *            required: true
 *            schema:
 *              type: STRING
 *              minLength: 1
 *              maxLength: 10000
 *              example: WOMEN
 *          - in: query
 *            name: loginId
 *            description: Unique identifier for the logged-in user
 *            required: true
 *            schema:
 *              type: STRING
 *              example: 36
 *      responses:
 *          '200':
 *              description: Resource fetched successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */


router.post('/addProductDetails', productDetailsController.addProductDetails);
/**
 * @swagger
 * /api/bworth/addProductDetails:
 *   post:
 *      description: Use to add new Product Details
 *      tags:
 *          - Application
 *      parameters:
 *          - in: body
 *            name: Add Product Details
 *            description: Product Details data
 *            schema:
 *              type: object
 *              required:
 *                 - SKUCode
 *                 - Brand
 *                 - Type
 *                 - productName
 *                 - For
 *                 - Occasion
 *                 - Size
 *                 - Colour
 *                 - Fabric
 *                 - Fit
 *                 - Design
 *                 - StyleCode
 *                 - Sleeves
 *                 - productLength
 *                 - SellingPrice
 *                 - Mrp
 *                 - Weight
 *                 - Length
 *                 - Height
 *                 - Width 
 *                 - productDescription 
 *                 - Image1
 *                 - Image2
 *                 - Image3
 *                 - Image4
 *                 - Image5
 *                 - Image6
 *                 - Image7
 *                 - Materials
 *                 - Care
 *                 - Shipment
 *                 - COD
 *                 - ReturnPolicy
 *              properties:
 *                  SKUCode:
 *                      type: string
 *                      example: as
 *                  Brand:
 *                      type: string
 *                      example: as
 *                  Type:
 *                      type: string
 *                      example: as
 *                  productName:
 *                      type: string
 *                      example: Product
 *                  For:
 *                      type: string
 *                      example: as
 *                  Occasion:
 *                      type: string
 *                      example: as
 *                  Size:
 *                      type: string
 *                      example: as
 *                  Colour:
 *                      type: string
 *                      example: as
 *                  Fabric:
 *                      type: string
 *                      example: as
 *                  Fit:
 *                      type: string
 *                      example: as
 *                  Design:
 *                      type: string
 *                      example: as
 *                  StyleCode:
 *                      type: string
 *                      example: as
 *                  Sleeves:
 *                      type: string
 *                      example: as
 *                  productLength:
 *                      type: string
 *                      example: asd
 *                  SellingPrice:
 *                      type: string
 *                      example: 212
 *                  Mrp:
 *                      type: bigint
 *                      example: 234
 *                  Weight:
 *                      type: string
 *                      example: 30
 *                  Length:
 *                      type: string
 *                      example: 100
 *                  Height:
 *                      type: string
 *                      example: 50
 *                  Width:
 *                      type: string
 *                      example: 40
 *                  productDescription:
 *                      type: string
 *                      example: A product for clothes
 *                  Image1:
 *                      type: string
 *                      example: https://example.com/image1.jpg
 *                  Image2:
 *                      type: string
 *                      example: https://example.com/image2.jpg
 *                  Image3:
 *                      type: string
 *                      example: https://example.com/image3.jpg
 *                  Image4:
 *                      type: string
 *                      example: https://example.com/image4.jpg
 *                  Image5:
 *                      type: string
 *                      example: https://example.com/image5.jpg
 *                  Image6:
 *                      type: string
 *                      example: https://example.com/image6.jpg
 *                  Image7:
 *                      type: string
 *                      example: https://example.com/image7.jpg
 *                  Materials:
 *                      type: string
 *                      example: 100
 *                  Care:
 *                      type: string
 *                      example: 100
 *                  Shipment:
 *                      type: string
 *                      example: 100
 *                  COD:
 *                      type: string
 *                      example: 100
 *                  Return Policy:
 *                      type: string
 *                      example: 100
 *      responses:
 *          '200':
 *              description: Resource added successfully
 *          '500':
 *              description: Internal server error
 *          '400':
 *              description: Bad request
 */


// router.post('/addProductDetails', productDetailsController.addProductDetails);
// /**
//  * @swagger
//  * /api/bworth/addProductDetails:
//  *   post:
//  *      description: Use to add new Product Details
//  *      tags:
//  *          - Application
//  *      parameters:
//  *          - in: body
//  *            name: Add Product Details
//  *            description: Product Details data
//  *            schema:
//  *              type: object
//  *              required:
//  *                 - productId
//  *                 - productImage
//  *                 - productName
//  *                 - productDescription
//  *                 - price
//  *                 - color
//  *                 - size
//  *                 - favourite
//  *                 - materialDescription
//  *                 - careDescription
//  *                 - shipmentDate
//  *                 - categoryType
//  *                 - brandName 
//  *                 - productType
//  *                 - filterType
//  *                 - codPolicy
//  *                 - returnPolicy 
//  *                 - favouriteStatus
//  *              properties:
//  *                  productId:
//  *                      type: BIGINT
//  *                      minLength: 1
//  *                      maxLength: 10000
//  *                      example: 19
//  *                  productImage:
//  *                      type: array
//  *                      items:
//  *                        type: STRING
//  *                      example: ["https://www.elegantm-trure.png", "https://encrypted-yvWg&s"]
//  *                  productName:
//  *                      type: STRING
//  *                      example: MOHAN
//  *                  productDescription:
//  *                      type: STRING
//  *                      example: Recycle Boucle Knit Cardigan Blue
//  *                  price:
//  *                      type: BIGINT
//  *                      minLength: 1
//  *                      maxLength: 10000
//  *                      example: 5000
//  *                  color:
//  *                      type: array
//  *                      items:
//  *                        type: STRING
//  *                      example: ["#000000", "#FF0000","#808080."]
//  *                  size:
//  *                      type: array
//  *                      items:
//  *                        type: STRING
//  *                      example: ["S", "M","L"]
//  *                  favourite:
//  *                      type: BOOLEAN
//  *                      minLength: 1
//  *                      maxLength: 1
//  *                      example: true
//  *                  materialDescription:
//  *                      type: STRING
//  *                      example: We work with monitoring programmes to ensure compliance with safety, health and quality standards for our products. 
//  *                  careDescription:
//  *                      type: STRING
//  *                      example: To keep your jackets and coats clean, you only need to freshen them up and go over them with a cloth or a clothes brush. If you need to dry clean a garment, look for a dry cleaner that uses technologies that are respectful of the environment.
//  *                  shipmentDate:
//  *                      type: STRING
//  *                      example: 09/11/2021 - 12/11/2021.
//  *                  categoryType:
//  *                      type: STRING
//  *                      minLength: 1
//  *                      maxLength: 1000
//  *                      example: men
//  *                  brandName:
//  *                      type: STRING
//  *                      minLength: 1
//  *                      maxLength: 1000
//  *                      example: Hangup
//  *                  productType:
//  *                      type: STRING
//  *                      minLength: 1
//  *                      maxLength: 1000
//  *                      example: KurtaSet
//  *                  filterType:
//  *                      type: STRING
//  *                      example: men
//  *                  codPolicy:
//  *                      type: STRING
//  *                      example: This is this codPolicy
//  *                  returnPolicy:
//  *                      type: STRING
//  *                      example: This is this returnPolicy
//  *                  favouriteStatus:
//  *                      type: BOOLEAN
//  *                      minLength: 1
//  *                      maxLength: 1
//  *                      example: true
//  *      responses:
//  *          '200':
//  *              description: Resource added successfully
//  *          '500':
//  *              description: Internal server error
//  *          '400':
//  *              description: Bad request
//  */

module.exports = router;
