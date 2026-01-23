const { User, Profile } = require('../models')
const { signToken } = require('../helpers/jwt.js')
const { comparePassword } = require('../helpers/bcrypt.js')
const { OAuth2Client } = require('google-auth-library')

class UserController {

    static async register(req, res, next) {
        try {
            const { email, password } = req.body
            await User.create({ email, password })
            res.status(201).json({ message: 'User created successfully. Please login to complete your profile.' })
        } catch (err) {
            next(err)
        }
    }

    static async login(req, res, next) {
        try {
            const { email, password } = req.body
            if (!email || !password) throw { name: "BadRequest", message: 'Email/Password required' }

            const user = await User.findOne({
                where: { email },
                include: [Profile]
            })

            if (!user || !comparePassword(password, user.password)) {
                throw { name: "Unauthorized", message: 'Invalid email or password' }
            }

            const access_token = signToken({ id: user.id, email: user.email })

            res.status(200).json({
                access_token,
                userId: user.id,
                email: user.email,
                hasProfile: !!user.Profile
            })
        } catch (err) {
            next(err)
        }
    }

    static async googleLogin(req, res, next) {
        try {
            const { token } = req.headers
            const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID)
            const ticket = await client.verifyIdToken({
                idToken: token,
                audience: process.env.GOOGLE_CLIENT_ID
            })
            const gPayload = ticket.getPayload()

            const [user, created] = await User.findOrCreate({
                where: { email: gPayload.email },
                defaults: {
                    email: gPayload.email,
                    password: Math.random().toString(36)
                },
            })

            const profile = await Profile.findOne({ where: { userId: user.id } })
            const access_token = signToken({ id: user.id, email: user.email })

            res.status(200).json({
                access_token,
                userId: user.id,
                email: user.email,
                hasProfile: !!profile
            })
        } catch (err) {
            next(err)
        }
    }
}

module.exports = UserController