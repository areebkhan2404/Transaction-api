const express = require('express')
const { getTransaction, addTransaction, getTransactions, updateTransaction, removeTransaction } = require('../controller/transactionController')

const router = express.Router()


router.get("/", getTransactions)
router.get("/:id", getTransaction)  
router.post("/", addTransaction)
router.put("/:id", updateTransaction)
router.delete("/:id",  removeTransaction )      



    module.exports =router