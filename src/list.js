const adder = (list) => ({
    add: (object) => { list.push(object) }
})

const remover = (list) => ({
    remove: (id) => { list = list.filter((object) => object.id = id) }
})

const createList = () => {
    let list = []

    return Object.assign(
        {},
        adder(list),
        remover(list),
    )
}

export default createList