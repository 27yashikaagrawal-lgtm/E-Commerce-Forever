import productModel from '../models/productModel.js'
import {v2 as cloudinary} from 'cloudinary'

// function for add Product
const addProduct = async (req,res) => {
    try{
        const {name,description,price,category,subCategory,sizes,bestseller} = req.body;
        const image1 = req.files.image1 && req.files.image1[0];
        const image2 = req.files.image2 && req.files.image2[0];
        const image3 = req.files.image3 && req.files.image3[0];
        const image4 = req.files.image4 && req.files.image4[0];

        // now we will store the images in cloudinary
        const images = [image1,image2,image3,image4].filter((item)=> item!== undefined)

        let imagesUrl = await Promise.all(
            images.map(async (item)=>{
                let result = await cloudinary.uploader.upload(item.path,{resource_type:'image'});
                return result.secure_url;
                
            })
        )
        // now we have to save this data in mongosDB database
        const productData = {
            name,
            description,category,subCategory,
            price:Number(price),
            bestseller:bestseller === "true" ? true:false,
            // we are convering strign to array
            sizes:JSON.parse(sizes), // we cannot array directly in form data 
            image:imagesUrl,
            date:Date.now(),
        }
        
        const product = new productModel(productData);
        await product.save();
        res.json({success:true,message:"Product Added successfully!"});

    }
    catch(err){
        console.log(err);
        res.json({success:false,message:err.message});        
    }
}

// function for list Product
const listProducts = async (req,res) => {
    try{
        const products = await productModel.find({});
        res.json({success:true,products});
    }
    catch(err){
        console.log(err);
        res.json({success:false,message:err.message});
    }
}
// function for removing Product
const removeProduct = async (req,res) => {
    try{
        await productModel.findByIdAndDelete(req.body.id);
        res.json({success:true,message:"Product removed successfully!"});

    }
    catch(err){
        console.log(err);
        res.json({success:false,message:err.message});
    }
}

// function for single Product info
const singleProduct = async (req,res) => {
    try{
        
        const product = await productModel.findById(req.body.id);
        res.json({success:true,product});

    }
    catch(err){
        console.log(err);
        res.json({success:false,message:err.message});
    }
}

export {singleProduct,listProducts,removeProduct,addProduct};