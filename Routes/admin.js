const { Router } = require("express");
const { z } = require("zod");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { JWT_ADMIN_SECRET } = require("../config");


const adminRouter = Router();
const { adminModel, courseModel } = require("../db");
const { adminMiddleware } = require("../middleware/admin");


adminRouter.post('/signup', async function(req, res) {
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

    const { email, password, firstName, lastName } = req.body;
    
    let errorThrown = false;
    try {
        const hashedPassword = await bcrypt.hash(password, 5);
        console.log(hashedPassword);

       await adminModel.create({
        email: email,
        password: hashedPassword,
        firstName: firstName,
        lastName: lastName
       });
    } catch(e) {
        console.log("Error while putting in db");
        res.json({
            message: "Admin Already Exists"
        });

        errorThrown = true;
      }
    if(!errorThrown) {
        res.json({
            message: "You are Signed Up!"
        });
    } 
    
    });


adminRouter.post('/login', async function(req, res) {
     const { email, password } = req.body;
    
        const response = await adminModel.findOne({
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
            }, JWT_ADMIN_SECRET);
            res.json({
                token: token
            });
        }
        else {
            res.status(403).json({
                message: "Error while Logging in!"
            });
        }

});

adminRouter.post('/course', adminMiddleware, async function(req, res) {
    const adminId = req.adminId;

    const { title, description, imageUrl, price } = req.body;

    const course = await courseModel.create({
        title: title, 
        description: description,
        imageUrl: imageUrl, 
        price: price, 
        createrId:adminId
    });
    res.json({
        message: "Course Created!",
        courseId: course._id
    });

});

adminRouter.put('/courese', adminMiddleware, async function(req, res) {
     const adminId = req.adminId;

    const { title, description, imageUrl, price, courseId } = req.body;

    const course = await courseModel.updateOne({
        _id: courseId,
        createrId: adminId
    }, {

        title: title, 
        description: description,
        imageUrl: imageUrl, 
        price: price, 
        creatorId:adminId
    });

    res.json({
        message: "Course Updated!",
        courseId: course._id
    });

});

adminRouter.get('/courese/bulk', adminMiddleware, async function(req, res) {
    const adminId = req.adminId;

       const courses = await courseModel.find({
        creatorId: adminId
    
    });

    res.json({
        message: "Course!",
        courses
    });

});

module.exports = {
    adminRouter: adminRouter
}