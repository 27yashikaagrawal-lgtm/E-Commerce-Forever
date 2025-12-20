import userModel from '../models/userModel.js';

// Add products to user Cart
const addToCart = async (req,res) =>{
    try{
        const {userId,itemId,size} = req.body;
        const userData = await userModel.findById(userId);
        let cartData = await userData.cartData;

        if(cartData[itemId]){ // Product exist in cart
            if(cartData[itemId][size]){ // product size also exist so we just increase the size
                cartData[itemId][size]+=1;
            }
            else{ // we get the product of that size first 
                cartData[itemId][size] = 1;
            }
        }
        else{
            // product is not in the cart we add it now
            cartData[itemId] = {};
            cartData[itemId][size] = 1;
        }

        await userModel.findByIdAndUpdate(userId,{cartData});
        res.json({success:true,message:"Added to Cart"});
    }
    catch(err){
        console.log(err);
        res.json({success:false,message:err.message});
    }
}




// Update user Cart
const updateCart = async (req,res) =>{
    try{
        const {userId,itemId,size,quantity} = req.body;
        const userData = await userModel.findById(userId);
        let cartData = await userData.cartData;

        cartData[itemId][size] = quantity;
        await userModel.findByIdAndUpdate(userId,{cartData});
        res.json({success:true,message:"Cart Updated"});

    }
    catch(err){
        console.log(err);
        res.json({success:false,message:err.message});
    }
}



// Get user Cart Data
const getUserCart = async (req,res) =>{
    try{
        const {userId} = req.body;
        const userData = await userModel.findById(userId);
        let cartData = await userData.cartData;

        res.json({success:true,cartData:userData.cartData});
    }
    catch(err){
        console.log(err);
        res.json({success:false,message:err.message});
    }
}

export {addToCart,updateCart,getUserCart};