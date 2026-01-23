const request = require('supertest')
const app = require('../app')
const { User, sequelize } = require('../models')

describe('UserController Testing', () => {
    beforeAll(async () => {
        await sequelize.sync({ force: true })
    })

    describe('POST /register', () => {
        test('Success register', async () => {
            const res = await request(app).post('/register').send({
                email: 'test@mail.com',
                password: 'password123'
            })
            expect(res.status).toBe(201)
            expect(res.body).toHaveProperty('message', 'User created successfully. Please login to complete your profile.')
        })

        test('Failed register - Email empty', async () => {
            const res = await request(app).post('/register').send({ password: '123' })
            expect(res.status).toBe(400)
        })
    })

    describe('POST /login', () => {
        test('Success login', async () => {
            const res = await request(app).post('/login').send({
                email: 'test@mail.com',
                password: 'password123'
            })
            expect(res.status).toBe(200)
            expect(res.body).toHaveProperty('access_token')
        })

        test('Failed login - Invalid credentials', async () => {
            const res = await request(app).post('/login').send({
                email: 'wrong@mail.com',
                password: 'wrong'
            })
            expect(res.status).toBe(401)
        })
    })
})