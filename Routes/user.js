// const express = require("express");
// const Router = express.Router (or)

const { Router } = require("express");
const { z } = require("zod");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { JWT_USER_SECRET } = require("../config");
const { userModel, purchaseModel, courseModel } = require("../db");
const { userMiddleware } = require("../middleware/user");

const userRouter = Router();


userRouter.post('/signup', async function(req, res) {
    const requiredBody = z.object({
        email: z.string().min(3).max(100).email(),
        password: z.string().min(6).max(30),
        firstName: z.string().min(3).max(100),
        lastName: z.string().min(3).max(100)
    });

    const parsedDataWithSuccess = requiredBody.safeParse(req.body);

    if(!parsedDataWithSuccess.success) {
        res.status(400).json({
            message: "Incorrrect Format",
            error: parsedDataWithSuccess.error
        });
        
        return;
    }

    const { email, password, firstName, lastName } =req.body;

    let errorThrown = false;
    try {
        const hashedPassword = await bcrypt.hash(password, 5);
        console.log(hashedPassword);

       await userModel.create({
        email: email,
        password: hashedPassword,
        firstName: firstName,
        lastName: lastName
       });
    } catch(e) {
        console.log("Error while putting in db");
        res.json({
            message: "User Already Exists"
        });

        errorThrown = true;
      }
    if(!errorThrown) {
        res.json({
            message: "You are Signed Up!"
        });
    }

    
});

userRouter.post('/login', async function(req, res) {
    const { email, password } = req.body;

    const response = await userModel.findOne({
        email: email
    });

    if(!response) {
        res.status(403).json({
            message: "user not found in db"
        });
    }

    const passwordMatch = await bcrypt.compare(password, response.password);

    if(passwordMatch) {
        const token = jwt.sign({
            id: response._id.toString()
        }, JWT_USER_SECRET);
        res.json({
            token: token
        });
    }
    else {
        res.status(403).json({
            message: "Error while Logging in!"
        });
    }
    res.json({
        message: "User Login Endpoint"
    })

});



userRouter.get('/purchase', userMiddleware, async function(req, res) {

    const userId = req.userId;
    
    const purchases = await purchaseModel.find({
        userId,
    }); 
    
    const courseData = await courseModel.find({
        _id: { $in: purchases.map(x => x.courseId) }
    });

    res.json({
        purchases, 
        courseData
    });

});



module.exports = {
    userRouter: userRouter
};
