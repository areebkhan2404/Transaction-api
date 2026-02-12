const Transaction = require("../models/transactionModel")
const { param } = require("../routes/transactionRoutes")

 const getTransactions =  async(req, res) => {
      
    //  Find all transaction in DB 
      const transactions =  await Transaction.find()
        
      if(!transactions){
         res.status(404)
         res.json({message : "Transactions Not Found! "})
      } 
       res.status(200)
       res.json(transactions)
    }  

     const getTransaction = async (req, res) => {

          //  Find Single transaction in DB 
      const transaction =  await Transaction.findById(req.params.id)
        
      if(!transaction){
         res.status(404)
         res.json({message : "Transaction Not Found! "})
      } 
       res.status(200)
       res.json(transaction)
    }  


     const addTransaction =  async (req, res) => {
          const {title , amount } = req.body
 
            if(!title || !amount){
                res.status(409)
                res.json({message : "PLEASE FILL ALL DETAILS!"})
            }

            const transaction =  await Transaction.create({title , amount})
               
                if(!transaction){
                    res.status(409).json({message : "Transaction Not Created!"})
                }
                 res.status(201).json(transaction)
               } 

      const updateTransaction = async (req, res) => {
        
        const updatedTransaction  = await Transaction.findByIdAndUpdate(req.params.id, req.body, {new : true })

          if(!updatedTransaction){
                    res.status(409).json({message : "Transaction Not Updated!"})
                }
                 res.status(200).json(updatedTransaction)
               } 
    
      
      const removeTransaction = async  (req, res) => {

      await Transaction.findByIdAndDelete(req.params.id)

       res.status(200).json({
          _id: req.params.id,
          message: "Transaction Removed!"
       })
         
    }



     module.exports = { getTransactions, addTransaction, getTransaction, updateTransaction, removeTransaction }