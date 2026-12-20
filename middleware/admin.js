const jwt = require("jsonwebtoken");
const { JWT_ADMIN_SECRET } = require("../config");

function adminMiddleware(req, res, next) {
    const token = req.headers.token;
    const decodeData = jwt.verify(token, JWT_ADMIN_SECRET);

    if(decodeData) {
        req.createrId = decodeData.id;
    }
    else {
        res.status(403).json({
            message: "you are not signed in"
        }); 
    }
    next();

}

module.exports = {
    adminMiddleware: adminMiddleware
};