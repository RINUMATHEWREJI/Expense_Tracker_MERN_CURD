const express = require('express');
const { createExpense, getExpense, updateExpense, deleteExpense } = require('../controllers/Expense.controller');
const { authMiddleware } = require('../middlewares/Auth.middleware');

const router = express.Router();

router.use(authMiddleware);
router.post('/',createExpense);
router.get('/',getExpense);
router.patch('/:id',updateExpense);
router.delete('/:id',deleteExpense);

module.exports = router;