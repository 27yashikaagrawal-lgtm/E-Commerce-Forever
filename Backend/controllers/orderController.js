import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import Stripe from 'stripe'
import razorpay from 'razorpay'
// global variables
const currency = 'inr'
const deliveryCharge = 10
// GATEWAY INITIALIZE

const getStripe = () => {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error("STRIPE_SECRET_KEY is missing");
  }
  return new Stripe(process.env.STRIPE_SECRET_KEY);
};

const getRazorPay = () => {
  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
    throw new Error("STRIPE_SECRET_KEY is missing");
  }
  return new razorpay({
    key_id:process.env.RAZORPAY_KEY_ID,
    key_secret:process.env.RAZORPAY_KEY_SECRET
  });
};



// placing order using cash on delivery 

const placeOrder = async (req,res) => {
    try{
        const {userId,items,amount,address } = req.body;
        // user id we wil get from header file from authentication
        // rest items amount address we will have to provide

        const orderData ={
            userId,
            items,
            address,
            amount,
            paymentMethod:"COD",
            payment:false,
            date:Date.now(),
        }

        const newOrder = new orderModel(orderData);
        await newOrder.save();

        await userModel.findByIdAndUpdate(userId,{cartData:{}});

        res.json({success:true,message:"Order Placed Successfully"})
    }
    catch(err){
        console.log(err);
        res.json({success:false,message:err.message});
    }
}



// placing order using Stripe Method 
const placeOrderStripe = async (req,res) => {
    try{
        const {userId,items,amount,address } = req.body;
        const {origin} = req.headers;

        const orderData ={
            userId,
            items,
            address,
            amount,
            paymentMethod:"Stripe",
            payment:false,
            date:Date.now(),
        }

        const newOrder = new orderModel(orderData);
        await newOrder.save();

        const line_items = items.map((item)=>({
            price_data : {
                currency:currency,
                product_data:{
                    name:item.name
                },
                unit_amount: item.price*100
            },
            quantity:item.quantity,
    }))
       line_items.push({
         price_data : {
                currency:currency,
                product_data:{
                    name:"delivery Charges"                },
                unit_amount: deliveryCharge*100
            },
            quantity:1,
       })

       const stripe = getStripe();
       const session = await stripe.checkout.sessions.create({
        success_url:`${origin}/verify?success=true&orderId=${newOrder._id}`,
        cancel_url:`${origin}/verify?success=false&orderId=${newOrder._id}`,
        line_items,
        mode:"payment",
       })

       res.json({success:true,session_url:session.url})
    }
    catch(err){
        console.log(err);
        res.json({success:false,message:err.message});
    }
}
// Verify Stripe

const verifyStripe = async (req,res) =>{
    const {userId,orderId,success} = req.body;

    try{
        if(success === 'true'){
            await orderModel.findByIdAndUpdate(orderId,{payment:true});
            await userModel.findByIdAndUpdate(userId,{cartData:{}});
            res.json({success:true});
        }
        else{
            await orderModel.findByIdAndDelete(orderId);
            res.json({success:false});
        }
    }
    catch(err){
        console.log(err);
        res.json({success:false,message:err.message});
    }

}


// placing order using Razorpay Method 

const placeOrderRazorPay = async (req,res) => {
    try{
        const {userId,items,amount,address } = req.body;
        const orderData ={
            userId,
            items,
            address,
            amount,
            paymentMethod:"Razorpay",
            payment:false,
            date:Date.now(),
        }
        const newOrder = new orderModel(orderData);
        await newOrder.save();

        const options = {
            amount: amount*100,
            currency:currency.toUpperCase(),
            receipt:newOrder._id.toString(),
        }
        const razorpayInstance = getRazorPay();
        await razorpayInstance.orders.create(options,(error,order)=>{
            if(error){
                console.log(error);
                return res.json({success:false,message:error});
            }
            res.json({success:true,order});
        })
    }
    catch(err){
        console.log(err);
        res.json({success:false,message:err.message});
    }
}

// ALL Orders data for Admin Panel
const allOrders = async (req,res) => {
    try{
        const orders = await orderModel.find({});
        res.json({success:true,orders});
    }
    catch(err){
        console.log(err);
        res.json({success:false,message:err.message})
    }
}


// User Order data for Frontend
const userOrder = async (req,res) => {
    try{
        const {userId} = req.body;
        const orders = await orderModel.find({userId})

        res.json({success:true,orders});
    }
    catch(err){
        console.log(err);
        res.json({success:false,message:err.message})
    }
}

// update Order Status from Admin Panel -- by defalut order is placed

const updateStatus = async (req,res) => {
    try{
        const {orderId,status} = req.body;
        await orderModel.findByIdAndUpdate(orderId,{status});
        res.json({success:true,message:"Status Updated!"})
    }
    catch(err){
        console.log(err);
        res.json({success:false,message:err.message})
    }
}

export {placeOrder,placeOrderRazorPay,placeOrderStripe,allOrders,userOrder,updateStatus,verifyStripe};