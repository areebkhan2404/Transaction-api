const express = require('express')
const connectDB = require('./config/db.Config')
require('dotenv').config()
  
 const PORT =  process.env.PORT || 5000
 const app = express()
 
//  DB CONNECTION
   connectDB()
   
    app.use(express.json())
    app.use(express.urlencoded())
    
  app.get("/" , (req, res) => {
     res.json({
         message : "WELCOME TO TRANSACTION API "
     })
  }) 
 
    app.use("/api/transaction" ,require("./routes/transactionRoutes"))



   app.listen(PORT , () => {
     console.log(`SERVER IS A RUNNING A PORT : ${PORT}`)
   })