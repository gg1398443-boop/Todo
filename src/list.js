const adder = (list) => ({
    add: (object) => {
        list.push(object)
        return (list.length - 1)
    }
})

const remover = (list) => ({
    remove: (target_index) => {
        list.splice(target_index, 1)
    }
})

const displayer = (list) => ({
    display: () => {
        const list_div = document.createElement("div")

        list.forEach(element => {
            element.display(list_div)
        });
    }
})

const createList = () => {
    const list = [];

    return Object.assign(
        { list },
        adder(list),
        remover(list),
    )
}

export default createList