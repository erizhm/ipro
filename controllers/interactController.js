const { Interaction, Profile, User } = require('../models');
const { generateDatePlan } = require('../helpers/geminiAi');
const { Op } = require('sequelize');

class InteractionController {
    static async sendRequest(req, res, next) {
        try {
            const senderId = req.user.id
            const { receiverId } = req.params

            if (senderId == receiverId) throw { name: "BadRequest", message: "Cannot interact with yourself" }

            const existing = await Interaction.findOne({
                where: { senderId, receiverId }
            })
            if (existing) throw { name: "BadRequest", message: "Request already sent" }

            const newInteraction = await Interaction.create({
                senderId,
                receiverId,
                status: 'pending'
            })

            res.status(201).json(newInteraction)
        } catch (err) {
            next(err);
        }
    }

    static async myRequests(req, res, next) {
        try {
            const userId = req.user.id

            const incoming = await Interaction.findAll({
                where: { receiverId: userId, status: 'pending' },
                include: [{ model: User, as: 'Sender', attributes: ['email'], include: [Profile] }]
            })

            const outgoing = await Interaction.findAll({
                where: { senderId: userId },
                include: [{ model: User, as: 'Receiver', attributes: ['email'], include: [Profile] }]
            })

            res.status(200).json({ incoming, outgoing })
        } catch (err) {
            next(err)
        }
    }

    static async takeAction(req, res, next) {
        try {
            const { id } = req.params
            const { status } = req.body
            const userId = req.user.id

            const interaction = await Interaction.findByPk(id)

            if (!interaction) throw { name: "NotFound", message: "Interaction not found" }
            if (interaction.receiverId !== userId) throw { name: "Forbidden" }

            await interaction.update({ status })

            res.status(200).json({ message: `Status updated to ${status}`, interaction })
        } catch (err) {
            next(err)
        }
    }

    static async generatePlan(req, res, next) {
        try {
            const { id } = req.params
            const userId = req.user.id

            const interaction = await Interaction.findByPk(id, {
                include: [
                    { model: User, as: 'Sender', include: [Profile] },
                    { model: User, as: 'Receiver', include: [Profile] }
                ]
            })

            if (!interaction) throw { name: "NotFound", message: "Interaction not found" }

            if (interaction.status !== 'accepted') {
                throw { name: "BadRequest", message: "You must be bonded (accepted) first" }
            }

            if (interaction.senderId !== userId && interaction.receiverId !== userId) {
                throw { name: "Forbidden" }
            }

            const aiResult = await generateDatePlan(
                interaction.Sender.Profile,
                interaction.Receiver.Profile
            )

            await interaction.update({ datePlan: aiResult })

            res.status(200).json({
                message: "Date plan generated successfully!",
                datePlan: aiResult
            })
        } catch (err) {
            next(err)
        }
    }

}

module.exports = InteractionController