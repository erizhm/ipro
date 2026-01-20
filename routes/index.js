const express = require('express');
const router = express.Router();
const UserController = require('../controllers/userController');
const authenticate = require('../middlewares/authentication.js')

const profileRouter = require('./profileRouter.js');

router.use('/profiles', authenticate, profileRouter);

router.post('/register', UserController.register)
router.post('/login', UserController.login)

module.exports = router;