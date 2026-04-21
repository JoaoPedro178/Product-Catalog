'use strict'

const { getItem } = require('../../services/inventario.js')

module.exports = async function (fastify, opts) {
  fastify.get('/getitem', async function (request, reply) {
    return JSON.stringify(await getItem(request.query.id), null, 2)
  })
}
