// const express = require("express");
// const Router = express.Router (or)

const { Router } = require("express");

const userRouter = Router();


userRouter.post('/signup', function(req, res) {
    res.json({
        message: "User Signup Endpoint"
    })

});

userRouter.post('/login', function(req, res) {
    res.json({
        message: "User Login Endpoint"
    })

});



userRouter.get('/purchase', function(req, res) {

});



module.exports = {
    userRouter: userRouter
}
