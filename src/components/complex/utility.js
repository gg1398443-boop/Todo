export const adder = (list) => ({
    add: (object) => {
        list.push(object)
        return (list.length - 1)
    }
})

export const remover = (list) => ({
    remove: (target_index) => {
        list.splice(target_index, 1)
    }
})