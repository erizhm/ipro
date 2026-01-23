const express = require('express')
const router = express.Router()
const ProfileController = require('../controllers/profileController')
const upload = require('../helpers/upload')

router.post('/me', upload.single('photos'), ProfileController.createMyProfile);
router.get('/me', ProfileController.getMyProfile)
router.put('/me', upload.single('photos'), ProfileController.updateMyProfile)
router.patch('/me', upload.single('photos'), ProfileController.updateMyProfile)
router.get('/discovery', ProfileController.getAllProfiles)
router.get('/:id', ProfileController.getProfileById)

module.exports = router

