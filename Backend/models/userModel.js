import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        require:true,
    },
    email:{
        type:String,
        require:true,
    },
    password:{
        type:String,
        require:true,
    },
    cartData:{
        type:Object,
        default:{}
    }
},{minimize:false})
// By default, Mongoose removes empty objects before saving to MongoDB.

const userModel = mongoose.models.user || mongoose.model('user',userSchema);

export default userModel;