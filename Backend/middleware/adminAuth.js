import jwt from 'jsonwebtoken'


const adminAuth = async (req,res,next) => {
    try{
        const {token} = req.headers;
        if(!token){
            return res.json({success:false,message:"Unauthorized Access Login Again!"});
        }
        const decoded = jwt.verify(token,process.env.JWT_SECRET_KEY);
        if(decoded!=process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD){
            return res.json({success:false,message:"Unauthorized Access!"});
        }
        next();
    }
    catch(err){
        console.log(err);
        return res.json({success:false,message:"Invalid or expired token!"});

    }
}

export default adminAuth;