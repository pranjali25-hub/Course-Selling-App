const { JWT_USER_SECRET } = require("../config");
const jwt = require("jsonwebtoken");

function userMiddleware(req, res, next) {
    const token = req.headers.token;
    const decodeData = jwt.verify(token, JWT_USER_SECRET);

    if(decodeData) {
        req.userId = decodeData.id;
    }
    else {
        res.status(403).json({
            message: "you are not signed in"
        }); 
    }
    next();

}

module.exports = {
    userMiddleware: userMiddleware
};