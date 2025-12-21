import express from 'express'
import {placeOrder,placeOrderRazorPay,placeOrderStripe,allOrders,userOrder,updateStatus,verifyStripe} from '../controllers/orderController.js'
import adminAuth from '../middleware/adminAuth.js'
import userAuth from '../middleware/userAuth.js'
const orderRouter = express.Router();

// These two can onlyy be handled by admin only
orderRouter.post('/list',adminAuth,allOrders);
orderRouter.post('/status',adminAuth,updateStatus);

// Payment Features Routes
orderRouter.post('/place',userAuth,placeOrder);
orderRouter.post('/stripe',userAuth,placeOrderStripe);
orderRouter.post('/razorpay',userAuth,placeOrderRazorPay);

// user Feature
orderRouter.post('/userorders',userAuth,userOrder);

// verify payment
orderRouter.post('/verifyStripe',userAuth,verifyStripe)



export default orderRouter