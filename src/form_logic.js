function refresh(event) {
    ["note", "todo"].forEach(type => {
        const clearNewType = (selector_name) => {
            const clearNewTypeField = (selector) => {
                const obj = {
                    inputDiv: document.querySelector("#new-" + type + ` .${selector}-input-div`),
                    input: document.querySelector("#new-" + type + ` #new-${selector}-field`)
                }
    
                obj.inputDiv.classList.add("hidden")
                obj.input.textContent = ""
            }
            const resetSelectors = () => {
                const projects_selector = document.querySelector("#new-" + type + ` #project-field`)
                projects_selector.innerHTML = ""
                const list_selector = document.querySelector("#new-" + type + ` #list-field`)

                const createOptions = () => {
                    const createOption = (value) => {
                        const option = document.createElement("option");
                        option.value = value;
                        option.textContent = String(value).charAt(0).toUpperCase() + String(value).slice(1);
                        return option
                    }
                    const createNew = (selector) => {
                        selector.appendChild(createOption("new"))
                    }

                    createNew(projects_selector)

                    projects.forEach((project, index) => {
                        const option = document.createElement("option");
                        option.value = index;
                        option.textContent = project.title;
                        option.selected = true;

                        projects_selector.appendChild(option)
                    });
                    projects_selector.addEventListener("change", function (event) {
                        // we want to add an event listener for when option is selected
                        // to change the list dropdown to the lists available on that project (option)
                        // available to use via the project variable
                        
                        list_selector.innerHTML = "";

                        list_selector.appendChild(createOption("none"));
                        createNew(list_selector);

                        // this will now be the index of projects
                        const index = this.value;

                        if (index != "new") {
                            projects[this.value].list.forEach((element, index) => {
                                if (element.list) {
                                    const option = document.createElement("option");
                                    option.value = index;
                                    option.textContent = element.title;
                                    option.selected = true;
    
                                    list_selector.appendChild(option)
                                }
                            })
                        }
                        else {

                        }
                    })

                }
                
                createOptions()
            }

            clearNewTypeField(selector_name)
            clearSelectors()
        }

        clearNewType("list")
        clearNewType("project")

        document.querySelector("#new-" + type + ` form`).reset()
    })
}

const close = document.querySelectorAll("#close")

close.forEach(button => {
    const closeDialog = (event) => {
        const dialogs = document.querySelectorAll("dialog")

        refresh()

        dialogs.forEach(dialog => {
            dialog.requestClose("requestClose");
        });
    }

    button.addEventListener("click", closeDialog)
});

//

import createTodo from "./components/core/todo.js";
import createNote from "./components/core/note.js";
import createList from "./components/complex/list.js"
import createProject, { projects } from "./components/complex/project.js"

["note", "todo"].forEach(type => {
    const project_div = document.querySelector(`#new-${type} .project-input-div`)
    const project_field = document.querySelector(`#new-${type} #project-field`)
    const project_input = document.querySelector(`#new-${type} #new-project-field`)
    
    const list_div = document.querySelector(`#new-${type} .list-input-div`)
    const list_field = document.querySelector(`#new-${type} #list-field`)
    const list_input = document.querySelector(`#new-${type} #new-list-field`)
    
    project_field.addEventListener("change", () => {
        if (project_field.value == "new") {
            project_input.required = true;
            project_div.classList.remove("hidden")
    
            list_field.disabled = false
            list_div.classList.remove("hidden")
        }
        else {
            project_input.required = false;
            project_div.classList.add("hidden")
        }
    })
    
    list_field.addEventListener("change", (event) => {
        list_input.innerHTML = "";
        
        if (project_field.value == "new") {
            list_div.classList.remove("hidden")
            project_input.required = true;
        }
        else {
            list_div.classList.add("hidden")
            project_input.required = false;
    
            projects[event.target.value].list
                .map((item, index) => ({ item, index }))
                .filter((element) => element.add && element.remove)
                .forEach(element => {
                    const list_option = document.createElement("option");
                    list_option.value = element.index;
                    list_option.textContent = element.title;
                    list_option.selected = true
    
                    list_input.appendChild(list_option)
                })
        }
    })

    const button = document.querySelector("#"+type)
})


//

const note = (event) => {
    let [content, project_choice, list_choice, project_name, list_name, ..._otherStuff] = event.target
    console.log([content, project_choice, list_choice, project_name, list_name])

    const note = createNote(
        content.value
    )

    if (list_choice.value == "new") {
        if (list_name.value != null) {
            const list = createList(
                list_name.value
            )

            list.add(note)

            if (project_choice.value == "new") {
                const project = createProject(
                    project_name.value
                )
                project.add(list)
                project.display()

                console.log("PROJECT CHANGE", projects.length)
                console.log(projects.push(project))
            }
            else {
                projects[list_choice.value].add(list)
            }    
        }
        else {
            if (project_choice.value == "new") {
                const project = createProject(
                    project_name.value
                )
                project.display()
                projects.push(project)
            }
            else {
                projects[project_choice.value].add(note)
            }
        }
    }
    else {
        projects[project_choice.value].list[list_choice.value].add(note)
    }
}
const note_form = document.querySelector("#new-note > form");
note_form.addEventListener("submit", note)

const todo = (event) => {}
const todo_form = document.querySelector("#new-todo > form");
note_form.addEventListener("submit", todo)