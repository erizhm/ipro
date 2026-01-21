const express = require('express')
const router = express.Router()
const InteractController = require('../controllers/interactController')

router.post('/:receiverId', InteractController.sendRequest)
router.get('/', InteractController.myRequests)
router.patch('/:id/action', InteractController.takeAction)
router.patch('/:id/generate-plan', InteractController.generatePlan)

module.exports = router