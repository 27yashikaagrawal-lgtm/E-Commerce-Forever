import express from 'express'
import {registerUser,loginUser,adminLogin} from '../controllers/userController.js'
import userAuth from '../middleware/userAuth.js';

const userRouter = express.Router();

userRouter.post('/register',registerUser);
userRouter.post('/login',loginUser);
userRouter.post('/admin',adminLogin);


// Verifying logic
userRouter.post("/verify", userAuth, (req, res) => {
  res.json({ success: true });
});

export default userRouter