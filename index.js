const express = require('express');
const app = express()
const studentRoutes = require('./routes/student.routes');
const connectDB = require('./config/db');
// const multer = require('multer');
const auth = require('./middlewares/auth')
const userRoutes = require('./routes/user.routes')
const { MulterError } = require('multer');
const rateLimit = require('express-rate-limit')
// const helmet = require('helmet')
const cors = require('cors')
const path = require('path')

const PORT = process.env.PORT || 4000

//connect db
connectDB()
const limiter = rateLimit({
    windowMs: 1000 * 60,
    max: 5,
    message: 'Too many request from this ip please try again later.'
})


app.use(express.urlencoded({ extended: false }))
app.use(express.json())


app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(cors())
// app.use(helmet()) //mostly use online server
app.use(limiter)
// app.use('/api/students', require('./routes/student.routes'))
app.use('/api/users', userRoutes)
app.use(auth)
app.use('/api/students', studentRoutes)

app.use((error, req, res, next) => {
    if (error instanceof MulterError) {
        return res.status(400).send(`Image Error: ${error.message} : ${error.code}`)
    } else if (error) {
        return res.status(400).send(`some thing went wrong ${error.message}`)
    }
    next()
})
app.listen(PORT, () => {
    console.log(`server is running on port number${PORT}`);

})


