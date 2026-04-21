const _ = require('lodash')

_.forEach([1,2,3], (i) => {
    //console.log(i)
})

const filtro = _.filter([1,2,3,4], (i) => {
    return i == 1
})

console.log(filtro)