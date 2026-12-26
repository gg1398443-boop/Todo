import { adder, remover } from "./utility.js"

const createList = (title) => {
    const list = [];
    const display = (project, index) => {
        const list_div = document.createElement("div")
        list_div.classList.add(`list-${index}`)

        list.forEach((element, index) => {
            element.display(list_div, index)
        });

        project.appendChild(list_div)
    }

    return Object.assign(
        { list, display, title, list: true },
        adder(list),
        remover(list),
    )
}

export default createList