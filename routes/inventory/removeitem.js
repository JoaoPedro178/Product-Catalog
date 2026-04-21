'use strict'

const { editItem, getItem, removeItem } = require('../../services/inventario.js')

module.exports = async function (fastify, opts) {
  fastify.post('/removeitem', async function (request, reply) {
    const { id } = request.body
    if (id) {
        const itemRemovido = await getItem(id)
        await removeItem(id)
        return reply.code(200).send(itemRemovido)
    }
    return reply.code(400).send({error: 'ID não encontrado'})
  })
}