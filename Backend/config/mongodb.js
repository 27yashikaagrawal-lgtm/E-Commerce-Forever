import mongoose from 'mongoose'

const connectDB = async () => {
    try{
        await mongoose.connect(`${process.env.MONGODB_URI}/e-commerce`);
        console.log("Mongodb connecetd");
    }
    catch(err){
        console.log(err);  
    }
}

export default connectDB;