
require('dotenv').config(); // Load environment variables from .env file
const express = require('express');
const swaggerJsDoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
const userRoutes = require('./routes/admin/user.routes');
const brandRoutes = require('./routes/admin/brand.routes');
const categoryRoutes = require('./routes/admin/category.routes');
const historyRoutes = require('./routes/admin/history.routes');
const itemRoutes = require('./routes/admin/item.routes');
const otpRoutes = require('./routes/admin/otp.routes');
const walletRoutes = require('./routes/admin/wallet.routes');
const phoneNumber= require('./routes/admin/phoneNumber.routes');
const LocationAddress=require('./routes/admin/LocationAddress.routes');
const SellClothes=require('./routes/admin/SellClothes.routes');
const TokenNumber=require('./routes/admin/TokenNumber.routes');
const PickupDrop=require('./routes/admin/PickupDrop.routes');
const checkOtpRoutes=require('./routes/admin/checkotp.routes');
const generateOtpRoutes=require('./routes/admin/generateotp.routes');
const checkTokenNumber=require('./routes/admin/checkToken.routes');
const generatetokenNumber=require('./routes/admin/generateToken');
const savedLocationAddress=require('./routes/admin/savedLocationAddresss.routes');
const wardrobeClothes=require('./routes/admin/wardrobeClothes.routes');
const sociallogin=require('./routes/admin/sociallogin.routes');
const locationList=require('./routes/admin/locationlist.routes');
const walletPrice=require('./routes/admin/walletPrice.routes');
const cartQuantity=require('./routes/admin/cartQuantity.routes');
const homeBanner=require('./routes/admin/homeBanner.routes');
const brandList=require('./routes/admin/brandList.routes');
const newCollection=require('./routes/admin/newCollection.routes');
const bestOffers=require('./routes/admin/bestOffers.routes');
const favouriteBrandsList=require('./routes/admin/favouriteBrandsList.routes');
const brandDiscount=require('./routes/admin/brandDiscount.routes');
const transactionList=require('./routes/admin/transactionList.routes');
const productListing=require('./routes/admin/productListing.routes');
const productQuantity=require('./routes/admin/productCartQuantity.routes');
const productCheckout=require('./routes/admin/productCheckout.routes');
const privacyPolicy=require('./routes/admin/privacyPolicy.routes');
const FAQ=require('./routes/admin/faq.routes');
const buyBackPolicy=require('./routes/admin/buyBackPolicy.routes');
const tokenPolicy=require('./routes/admin/tokenPolicy.routes');
const profileSetting=require('./routes/admin/profileSetting.routes');
const tokenTransaction=require('./routes/admin/tokenTransaction.routes');
const myOrder=require('./routes/admin/myOrder.routes');
const dropLocation=require('./routes/admin/dropLocation.routes');
const vendorList=require('./routes/admin/vendorList.routes');
const pickupAddress=require('./routes/admin/pickupAddress.routes');
const orderTracking=require('./routes/admin/orderTracking.routes');
const orderConfirmation=require('./routes/admin/orderConfirmation.routes');
const productDetails=require('./routes/admin/productDetails.routes');
const orderSummary=require('./routes/admin/orderConfirmation.routes');
const passwordSecurity=require('./routes/admin/passwordSecurity.routes');
const chooseSecurity=require('./routes/admin/chooseSecurity.routes');
const letUsKnow=require('./routes/admin/letUsKnow.routes');
const youMayLike=require('./routes/admin/youMayLike.routes');
const filterList=require('./routes/admin/filterList.routes');
const underBwallet=require('./routes/admin/underBwallet.routes');
const addFavourite=require('./routes/admin/addFavourite.routes');
const savedPinCode=require('./routes/admin/savedPinCode.routes');
const productPayment=require('./routes/admin/productPayment.routes');
const addFacebookLogin=require('./routes/admin/facebookLogin.routes');

const dropToken=require('./routes/admin/dropToken.routes');
const pickupToken=require('./routes/admin/pickupToken.routes');
const brandAvailability=require('./routes/admin/brandAvailabilty.routes');
const cancelOrder=require('./routes/admin/cancellOrder.routes');
const orderDetail=require('./routes/admin/orderDetail.routes');
const productAvailabilities=require('./routes/admin/productAvailability.routes');
const sellerManagement=require('./routes/admin/sellerManagement.routes');
const orderStatus=require('./routes/admin/orderStatus.routes');

const app = express();

const port = process.env.PORT || 3001;

const cors = require('cors'); 
app.use(express.json());
app.use(cors({
  // origin: 
   origin:[process.env.CORS_ORIGIN || 
  'http://localhost:3001', 'http://localhost:3002'
],
  methods: ['GET', 'POST', "DELETE"], 
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

const swaggerOptionsAdmin = {
  swaggerDefinition: {
    info: {
      title: 'Bworth Admin API',
      version: '1.0.0',
      description: 'Admin API Information',
      contact: {
        name: 'Developer',
      },

            servers: [
            {
                url: process.env.URL_subpath // This sets the base path to /api
            }
        ]

    },
    servers: [{ url: 'https://71d5-2401-4900-1c63-7fdf-942a-854d-b73e-208e.ngrok-free.app/' }] // Replace with your Ngrok URL
  },
  apis: ['./routes/admin/*.js'],
};

const swaggerOptionsApp = {
  swaggerDefinition: {
    info: {
      title: 'Bworth Application API',
      version: '1.0.0',
	        description: 'Application API Information',
      contact: {
        name: 'Developer1',
      },
    servers: [
            {
                url: process.env.URL_subpath // This sets the base path to /api
            }
        ]
    },
    servers: [{ url: 'https://71d5-2401-4900-1c63-7fdf-942a-854d-b73e-208e.ngrok-free.app/' }] // Replace with your Ngrok URL
  },
  apis: ['./routes/app/*.js'],
};
const swaggerDocsAdmin = swaggerJsDoc(swaggerOptionsAdmin);
const swaggerDocsApp = swaggerJsDoc(swaggerOptionsApp);

app.use('/rest-api-admin', swaggerUi.serve, swaggerUi.setup(swaggerDocsAdmin));



// Define routes
app.use(process.env.LOCAL === 'true' ? '/api/bworth': '/bworth', [
  userRoutes,
  brandRoutes,
  categoryRoutes,
  historyRoutes,
  itemRoutes,
  otpRoutes,
  walletRoutes,
  phoneNumber,
  LocationAddress,
  SellClothes,
  TokenNumber,
  PickupDrop,
  // CheckPhoneNumberRoutes,
  checkOtpRoutes,
  generateOtpRoutes,
  checkTokenNumber,
  generatetokenNumber,
  savedLocationAddress,
  wardrobeClothes,
  sociallogin,
  locationList,
  walletPrice,
  cartQuantity,
  homeBanner,
  brandList,
  newCollection,
  bestOffers,
  favouriteBrandsList,
  brandDiscount,
  transactionList,
  productListing,
  productQuantity,
  productCheckout,
  privacyPolicy,
  FAQ,
  buyBackPolicy,
  tokenPolicy,
  profileSetting,
  tokenTransaction,
  myOrder,
  dropLocation,
  vendorList,
  pickupAddress,
  orderTracking,
  orderConfirmation,
  productDetails,
  orderSummary,
  passwordSecurity,
  chooseSecurity,
  letUsKnow,
  youMayLike,
  filterList,
  underBwallet,
  addFavourite,
  savedPinCode,
  productPayment,
  addFacebookLogin,
  dropToken,
  pickupToken,
  brandAvailability,
  cancelOrder,
  orderDetail,
  productAvailabilities,
  sellerManagement,
  orderStatus

]);


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
