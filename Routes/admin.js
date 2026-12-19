const { Router } = require("express");
const zod = require("zod");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtojen");
const JWT_SECRET = "asdasd123";


const adminRouter = Router();
const { adminModel } = require("../db");


adminRouter.post('/signup', function(req, res) {
    res.json({
        message: "User Signup Endpoint"
    })

});

adminRouter.post('/login', function(req, res) {
    res.json({
        message: "User Login Endpoint"
    })

});

adminRouter.post('/courese', function(req, res) {
    res.json({
        message: "User Login Endpoint"
    })

});

adminRouter.put('/courese', function(req, res) {
    res.json({
        message: "User Login Endpoint"
    })

});

adminRouter.get('/courese', function(req, res) {
    res.json({
        message: "User Login Endpoint"
    })

});

module.exports = {
    adminRouter: adminRouter
}