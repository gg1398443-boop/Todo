import { adder, remover } from "./utility.js"

const createProject = (title) => {
    const list = [];
    const display = (default_project = false) => {
        const menu = document.querySelector("menu")
        const content = document.querySelector("#content")
        const project_div = document.createElement("div")
        project_div.textContent = title

        const show = () => {
            content.innerHTML = "";

            const title_tag = document.createElement("h1")
            title_tag.textContent = title

            content.appendChild(title_tag)

            list.forEach((element, index) => {
                element.display(content)
            });
        }

        if (default_project) {
            show()
        }

        project_div.addEventListener("click", show)

        menu.appendChild(project_div)
    }

    return Object.assign(
        { list, display, title },
        adder(list),
        remover(list),
    )
}

export const projects = []
const default_project = createProject("Home")
default_project.display(true)
projects.push(default_project)

export default createProject