const jwt = require('jsonwebtoken')
const User = require('../models/user.model')
const auth = async (req, res, next) => {
    try {
        const bearerHeader = req.headers['authorization']
        if (typeof bearerHeader != 'undefined') {
            // console.log(bearerHeader);
            const token = bearerHeader.split(' ')[1]
            const user = jwt.verify(token, process.env.JWT_SECRET)
            req.token = user
            next()

        } else {
            res.status(401).json({ message: 'no token provided' })
        }
    } catch (error) {
        res.status(403).json({ message: "invalid or expires token" })
    }
}
module.exports = auth