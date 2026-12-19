const { JWT_ADMIN_SECRET } = require("../config");
const jwt = require("jsonwebtoken");

function adminMiddleware(req, res, next) {
    const token = req.headers.token;
    const decodeData = jwt.verify(token, JWT_ADMIN_SECRET);

    if(decodeData) {
        req.adminId = decodeData.id;
    }
    else {
        res.status(403).json({
            message: "you are not signed in"
        }); 
    }

}

module.exports = {
    adminMiddleware: adminMiddleware
};