const { User, Profile } = require('../models')
const { signToken } = require('../helpers/jwt.js')
const { comparePassword } = require('../helpers/bcrypt.js')
const { OAuth2Client } = require('google-auth-library')

class UserController {

    static async register(req, res, next) {
        try {
            const { email, password, gender, lookingFor, dateOfBirth, city } = req.body

            const newUser = await User.create({ email, password })

            await Profile.create({ gender, lookingFor, dateOfBirth, city, userId: newUser.id })

            res.status(201).json({ message: 'User created successfully' })
        } catch (err) {
            next(err)
        }
    }

    static async login(req, res, next) {
        try {
            const { email, password } = req.body

            if (!email || !password) {
                throw { name: "BadRequest", message: 'Email and password are required' }
            }

            const user = await User.findOne({ where: { email } })
            
            if (!user) {
                throw { name: "Unauthorized" , message: 'Invalid email or password' }
            }

            const isPasswordValid = comparePassword(password, user.password)

            if (!isPasswordValid) {
                throw { name: "Unauthorized" , message: 'Invalid email or password' }
            }

            const access_token = signToken({ id: user.id, email: user.email })
            
            res.status(200).json({ access_token })
        } catch (err) {
            next(err)
        }
    }

    static async googleLogin(req, res, next) {
        try {
            const { token } = req.headers
            const client = new OAuth2Client();

            const ticket = await client.verifyIdToken({
                idToken: token,
                audience: process.env.GOOGLE_CLIENT_ID
            });

            const gPayload = ticket.getPayload();

            console.log(gPayload);

            if (!gPayload.email_verified) throw { name: "GoogleLogin" }

            const [user, created] = await User.findOrCreate({
                where: {
                    username: gPayload.email
                },
                defaults: {
                    username: gPayload.email,
                    password: "google_password"
                },
            });

            const payload = {
                id: user.id,
                username: user.username,
            }

            const access_token = createToken(payload)

            res.status(200).json({ access_token });
        } catch (err) {
            console.log(err);
            next(err)
        }
    }

}

module.exports = UserController