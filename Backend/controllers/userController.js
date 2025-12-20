import userModel from '../models/userModel.js'
import validator from 'validator'
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken'

const createToken = (id) => {
    return jwt.sign({id},process.env.JWT_SECRET_KEY, { expiresIn: "7d" } );
}



// Route for user Login
const loginUser = async (req,res) =>{
    try{
        const {email,password} = req.body;
        const user = await userModel.findOne({email:email});
        // first checking whether user registered or not
        if(!user){
            return res.json({success:false,message:"User not registered!"})
        }
        // now we will check the user password
        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.json({success:false,message:"Invalid Password!"})
        }
       
        const token = createToken(user._id);
        res.json({success:true,token});
        

    }
    catch(err){
        console.log(err);
        res.json({success:false,message:err.message});
    }


}
// Route for user Registration
const registerUser = async (req,res) =>{
    try{
        const {name,email,password} = req.body;

        // check user already exists or not
        const userExists = await userModel.findOne({email});

        if(userExists){
            return res.json({success:false,message:"User already registered!"});
        
        }

        // validating email format and strong password
        if(!validator.isEmail(email)){
            return res.json({success:false,message:"Please enter a valid email-address"});
        }
        
        if(password.length < 8){
            return res.json({success:false,message:"Please enter a strong password"});
        }
        // for hashing the password for security by bcrypt
        const hashedPassword  = await bcrypt.hash(password,10);
        const newUser = new userModel({
            name:name,
            email:email,
            password:hashedPassword,
        });
        const user = await newUser.save();

        const token = createToken(user._id);

        res.json({success:true,token});
    }
    catch(err){
        console.log(err);
        res.json({success:false,message:err.message});
    }
}

// Router for admin login

const adminLogin = async (req,res) =>{
    try{
        const {email,password} = req.body;
        
        if(email!=process.env.ADMIN_EMAIL){
            return res.json({success:false,message:"Unauthorized Access!"});
        }
        if(password!=process.env.ADMIN_PASSWORD){
            return res.json({success:false,message:"Unauthorized Access!"});
        }
        const token = jwt.sign(email+password,process.env.JWT_SECRET_KEY);
        res.json({success:true,token});
    }
    catch(err){
        console.log(err);
    }
}
export {registerUser,loginUser,adminLogin};
