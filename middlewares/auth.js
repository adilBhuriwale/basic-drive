const jwt = require('jsonwebtoken');

function auth(req,res, next){
    const token = req.cookies.token;

    if(!token) {
        return res.status(401).json({
            message: "Unuthorized"
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = {
            _id: decoded.userId,  // Make sure we have the _id field
            username: decoded.username,
            email: decoded.email
        };
        next();
    }
    catch {
        return res.status(401).json({
            message: "Unuthorized"
        });
    }
};

module.exports = auth;