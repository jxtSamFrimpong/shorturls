const assert = require('node:assert')
const bcrypt = require('bcrypt')
const { test, after, beforeEach, describe } = require('node:test')
const supertest = require('supertest')

const app = require('../../../app')
const api = supertest(app)
const User = require('../../models/users')

describe('Users API Test Suite', () => {
    beforeEach(async () => {
        await User.destroy({ where: {} })
    })

    test('Get All Users at Start of Test, No Authentication, Should Fail with 400', async () => {
        const response = await api.get('/api/users')
        assert.strictEqual(response.status, 401)
    })

    test('Add Samee User Will be rejected', async()=> {
        const newUser = {
            paymentTier: 'free',
            dateCreated: new Date().toISOString(),
            fname: 'John',
            lname: 'Doe',
            passwd: 'password123',
            email: 'doe.adjaho@gog.gh'
        }
        await api.post('/api/users')
            .send(newUser)
            .set('Accept', 'application/json')
            .expect('Content-Type', /application\/json/)
            .expect(201)

        await api.post('/api/users')
            .send(newUser)
            .set('Accept', 'application/json')
            .expect('Content-Type', /application\/json/)
            .expect(500)
    })

    test('Add New User with Wrong Email', async()=> {
        const newUser = {
            paymentTier: 'free',
            dateCreated: new Date().toISOString(),
            fname: 'John2',
            lname: 'Doe2',
            passwd: 'password123',
            email: 'not-an-email'
        }
        await api.post('/api/users')
            .send(newUser)
            .set('Accept', 'application/json')
            .expect('Content-Type', /application\/json/)
            .expect(500)
    })

    test('Add New User with Wrong Payments Tier', async()=> {
        const newUser = {
            paymentTier: 'doesnt-exist',
            dateCreated: new Date().toISOString(),
            fname: 'John2',
            lname: 'Doe2',
            passwd: 'password123',
            email: 'doe.adjaho@gog.gh'
        }
        await api.post('/api/users')
            .send(newUser)
            .set('Accept', 'application/json')
            .expect('Content-Type', /application\/json/)
            .expect(400)
    })

    test('Add New User with Wrong No Name Fields', async()=> {
        const newUser = {
            paymentTier: 'doesnt-exist',
            dateCreated: new Date().toISOString(),
            passwd: 'password123',
            email: 'doe.adjaho@gog.gh'
        }
        await api.post('/api/users')
            .send(newUser)
            .set('Accept', 'application/json')
            .expect('Content-Type', /application\/json/)
            .expect(400)
    })

    test('Add New User with Wrong No Password Fields', async()=> {
        const newUser = {
            paymentTier: 'doesnt-exist',
            dateCreated: new Date().toISOString(),
            fname: 'John2',
            lname: 'Doe2',
            email: 'doe.adjaho@gog.gh'
        }
        await api.post('/api/users')
            .send(newUser)
            .set('Accept', 'application/json')
            .expect('Content-Type', /application\/json/)
            .expect(400)
    })

    test('Add New User with Wrong No Email Fields', async()=> {
        const newUser = {
            paymentTier: 'free',
            rateLimits: 20,
            dateCreated: new Date().toISOString(),
            fname: 'John2',
            lname: 'Doe2',
            passwd: 'password123'
        }
        await api.post('/api/users')
            .send(newUser)
            .set('Accept', 'application/json')
            .expect('Content-Type', /application\/json/)
            .expect(400)
    })

    test('Add New User with Undeserved Rate Limits Tiers', async()=> {
        const newUser = {
            paymentTier: 'free',
            dateCreated: new Date().toISOString(),
            fname: 'John2',
            lname: 'Doe2',
            passwd: 'password123',
            email: 'doe.adjaho@gog.gh'
        }
        newUser.rateLimits = 21
        await api.post('/api/users')
            .send(newUser)
            .set('Accept', 'application/json')
            .expect('Content-Type', /application\/json/)
            .expect(400)
        newUser.paymentTier = 'classic'
        newUser.rateLimits = 81
        await api.post('/api/users')
            .send(newUser)
            .set('Accept', 'application/json')
            .expect('Content-Type', /application\/json/)
            .expect(400)
        newUser.paymentTier = 'premium'
        newUser.rateLimits = 201
        await api.post('/api/users')
            .send(newUser)
            .set('Accept', 'application/json')
            .expect('Content-Type', /application\/json/)
            .expect(400)
    })

    test('Add New User with Invalid Date', async()=> {
        const newUser = {
            paymentTier: 'free',
            rateLimits: 20,
            dateCreated: 'not-a-date',
            fname: 'John3',
            lname: 'Doe3',
            email: 'real-john.doe@someone.com',
            passwd: 'password123'
        }
        await api.post('/api/users')
            .send(newUser)
            .set('Accept', 'application/json')
            .expect('Content-Type', /application\/json/)
            .expect(500)
    })

    test('Add New User with Valid Details, Login and Get User Details', async()=> {
        const newUser = {
            paymentTier: 'free',
            dateCreated: new Date().toISOString(),
            fname: 'John',
            lname: 'Doe',
            passwd: 'password123',
            email: 'doe.adjaho@gog.gh'
        }
        let tokenObject = {}
        const response1 = await api.post('/api/users')
            .send(newUser)
            .set('Accept', 'application/json')
            .expect('Content-Type', /application\/json/)
            .expect(201)

        const response2 = await api
        .post('/api/login')
        .set('Accept', 'application/json')
        .send(newUser)
        .expect('Content-Type', /application\/json/)
        .expect(200)

        const response3 = await api
        .get(`/api/users/${response1.body.id}`)
        .set('Authorization', `Bearer ${response2.body.token}`)
        .set('Accept', 'application/json')
        .expect('Content-Type', /application\/json/)
        .expect(200)

        assert.strictEqual(response3.body.id, response1.body.id)
        assert.strictEqual(response3.body.id, newUser.email)
    })
})
