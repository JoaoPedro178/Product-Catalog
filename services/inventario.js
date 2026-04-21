const fs = require('fs/promises')
const path =require('path')
const _ = require('lodash')

const inventoryPath = path.join(__dirname, '..', 'data/inventario.json')
const seqPath = path.join(__dirname, '..','data/seq.json')

const createSeqIfNotExists = async () => {
    try {
        await fs.access(seqPath, fs.constants.F_OK)
    } catch (erro) {
        await fs.writeFile(seqPath, JSON.stringify({ seq: 0 }, null, 2), 'utf-8')
    }
}

const getSeq = async () => {
    await createSeqIfNotExists()
    const seqContent = JSON.parse(await fs.readFile(seqPath, 'utf-8'))
    return Number(seqContent.seq)
}

const incrementSeq = async () => {
    const seq = await getSeq()
    await fs.writeFile(seqPath, JSON.stringify({seq: seq + 1}, null, 2), 'utf-8')
}

const createInventoryIfNotExists = async () => {
    try {
        await fs.access(inventoryPath, fs.constants.F_OK)
    } catch (erro) {
        await fs.writeFile(inventoryPath, '[]', 'utf-8')
    }
}

const getAll = async () => {
    await createInventoryIfNotExists()
    return JSON.parse(await fs.readFile(inventoryPath, 'utf-8'))
}

const saveInventory = async (data) => {
    await fs.writeFile(inventoryPath, JSON.stringify(data, null, 2), 'utf-8')
}

const getItem = async (id) => {
    const inventoryContent = await getAll()
    return inventoryContent.find(item => item.id == id)
}

const insertItem = async (descricao, quantidade) => {
    let inventoryContent = await getAll()
    const id = await getSeq()

    inventoryContent.push({
        id,
        descricao,
        quantidade
    })

    await saveInventory(inventoryContent)
    await incrementSeq()
}

const editItem = async ({ id, descricao=null, quantidade=null }) => {
    const inventoryContent = await getAll()
    const updatedInventory = inventoryContent.map((item) => {
        if (item.id == id) {
            return {
                ...item,
                descricao: descricao ?? item.descricao,
                quantidade: quantidade ?? item.quantidade
            }
        }
        return item
    })
    await saveInventory(updatedInventory)
}

const removeAll = async () => {
    await fs.writeFile(inventoryPath, '[]', 'utf-8')
    await fs.writeFile(seqPath, '{ seq: 0 }', 'utf-8')
}

const removeItem = async (id) => {
    const inventoryContent = await getAll()
    const updatedInventory = inventoryContent.filter(item => Number(item.id) !== Number(id))
    await saveInventory(updatedInventory)
}

module.exports = {
    getAll,
    getItem,
    insertItem,
    editItem,
    removeItem,
    removeAll
}