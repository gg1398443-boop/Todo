const adder = (list) => ({
    add: (object) => {
        list.push(object)
        return (list.length - 1)
    }
})

const remover = (list) => ({
    remove: (target_index) => {
        list.splice(target_index, -1)
    }
})

const createProject = () => {
    const list = [];

    return Object.assign(
        { list },
        adder(list),
        remover(list),
    )
}

export default createList