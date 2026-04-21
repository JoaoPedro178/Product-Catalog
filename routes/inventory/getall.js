'use strict'

const { getAll } = require('../../services/inventario.js')

module.exports = async function (fastify, opts) {
  fastify.get('/getall', async function (request, reply) {
    return JSON.stringify(await getAll(), null, 2)
  })
}
