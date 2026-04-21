'use strict'

const { editItem, getItem } = require('../../services/inventario.js')

module.exports = async function (fastify, opts) {
  fastify.post('/edititem', async function (request, reply) {
    const { id, descricao, quantidade } = request.body
    if (id) {
        editItem({id, descricao, quantidade})
        return reply.code(200).send(await getItem(id))
    }
    return reply.code(400).send({error: 'ID não encontrado'})
  })
}
