const express = require('express');
const { requireAdmin, authMiddleware } = require('../middlewares/Auth.middleware');
const { getUsers, getUserExpenses, deleteUsers } = require('../controllers/Admin.controller');
const router = express.Router();

router.use(authMiddleware);
router.use(requireAdmin);

router.get('/users',getUsers);
router.get('/users/:userId',getUserExpenses);
router.delete('/users/:userId',deleteUsers);



module.exports = router;