const express = require('express')
const router = express.Router()
const ProfileController = require('../controllers/profileController')

router.get('/me/', ProfileController.getProfile)
router.put('/me', ProfileController.updateProfile)


module.exports = router