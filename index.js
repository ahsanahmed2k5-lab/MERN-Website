let express = require('express')
let cors = require('cors')
let mongoose = require('mongoose')
const enquiryRoutes = require('./App/Routes/web/enquiryRoutes')
require('dotenv').config()
let app = express()
app.use(cors())
app.use(express.json())

// Routes

app.use('/api/website/enquiry' , enquiryRoutes)



mongoose.connect(process.env.DBURl).then(()=>{
    console.log('Connected To MongoDB')
    app.listen(process.env.PORT , ()=>{
        console.log('Server is Running')
    })
}).catch((err) => {console.log(err)}) 