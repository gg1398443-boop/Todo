const createOption = (value, selected = false) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = String(value).charAt(0).toUpperCase() + String(value).slice(1);
    option.selected = selected
    return option
}
const createOptions = (selector, list) => {
    list.forEach((project, index) => {
        const option = document.createElement("option");
        option.value = index;
        option.textContent = project.title;
        option.selected = true;

        selector.appendChild(option)
    });
}
const createNew = (selector) => {
    selector.appendChild(createOption("new"))
}
const createNone = (selector) => {
    selector.appendChild(createOption("none", true))
}

const selector = (property_type, selector_name, allow_null = true, onSelectChange = () => {}) => {
    const select_input = document.querySelector("#new-"+ property_type + " " + "#" + selector_name + "-field");
    const name_input = document.querySelector("#new-"+ property_type + " " + "#new-" + selector_name + "-field");
    const select = (() => {
        const enable = () => {
            select_input.disabled = false;
        }
        const disable = () => {
            select_input.disabled = true
        }
        const set = (list = false) => {
            select_input.innerHTML = ""
            createNew(select_input)
            if (allow_null) {
                createNone(select_input)
            }
            if (list != false && list.length != 0) {
                createOptions(select_input, list)
            }
        }

        return {
            enable,
            disable,
            set
        }
    })()
    const name = (() => {    
        const input_wrapper = name_input.parentElement;

        // also test these functions before moving on
        const enable = () => {
            input_wrapper.classList.remove("hidden")

            name_input.disabled = false
            name_input.required = true;
        }
        const disable = () => {
            input_wrapper.classList.add("hidden")

            name_input.enable = true
            name_input.required = false;
        }
        return {
            enable,
            disable
        }
    })()

    select_input.addEventListener("change", (event) => {
        if (event.target.value == "new") {
            name.enable();
        }
        else {
            name.disable();
        };

        onSelectChange(event)
    })

    return {
        select,
        name
    }
}

const list = (type, onChange) => {
    return selector(type, "list", true, onChange)
}

const project = (type, onChange) => {
    return selector(type, "project", false, onChange)
}

// TESTS

import { projects } from './components/complex/project.js'

import createTodo from './components/core/todo.js'
import createNote from './components/core/note.js'
import createProject from './components/complex/project.js'
import createList from './components/complex/list.js'

const adder = (type, object) => {
    if (type == "note") {
        return createNote(...object)
    }
    else if (type == "todo") {
        return createTodo(...object)
    }
}

["note", "todo"].forEach(type => {
    const dialog = document.querySelector("#new-" + type)
    const close_button = document.querySelector("#new-" + type + " " + ".close")
    close_button.addEventListener("click", () => dialog.requestClose("requestClose"))

    const form = document.querySelector("#new-" + type + " > " + "form")
    form.addEventListener("submit", (event) => {
        console.log(event)
        const values = (() => {
            const array = [];
            
            for (let i in event.target) {
                if (event.target[i].matches('button[type="submit"]')) {
                    return array;
                }
                else {
                    array.push(event.target[i].value)
                }
            }
        })()
        // there is an exact number of fields which is equal in both of them
        // grab the length, subtract by that, then slice, and you have two objects,
        // one is the fields that will be given to the new object, 
        // the other is the fields that will be to identify where to place it
        // ? / 4
        const obj = values.splice(0, values.length - 4);
        const [ project_index, list_index, project_title, list_title] = values;

        console.log(project_index, list_index)

        let project;
        if (project_index == "new") {
            project = createProject(project_title)

            if (list_index == "new") {
                const list = createList(list_title)
                list.add(adder(type, obj))

                project.add(list)
                projects.push(project)
            }
            else {
                // no list

                project.add(adder(type, obj))
                projects.push(project)
            }
        }
        else {
            project = projects[project_index]

            if (list_index == "new") {
                const list = createList(list_title)
                list.add(adder(type, obj))

                project.add(list)
            }
            else {
                // no list
                project.add(adder(type, obj))
            }
        }
        
        const menu = document.querySelector("menu")
        menu.innerHTML = ""
        projects.forEach(project => {
            project.display()
        })
        project.show()
    })

    const list_select_html = list(type)
    list_select_html.select.set()

    const refreshLists = (event) => {
        const selector_input_html = document.querySelector("#new-"+type+" "+"#project-field")
        const project_index = selector_input_html.value
        
        if (project_index == "new") {
            list_select_html.select.set()
        }
        else {
            list_select_html.name.disable()
            list_select_html.select.set(projects[selector_input_html.value].list)
        }
    }

    const project_select_html = project(type, refreshLists)
    project_select_html.select.set(projects)

    const openFormButton = document.querySelector("#" + type)
    openFormButton.addEventListener("click", (event) => {
        project_select_html.select.set(projects)
        refreshLists(event);
    })
})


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

/* function refresh(event) {
    ["note", "todo"].forEach(type => {
        const projectBehaves = (event) => {
            resetList(event)
        }

        const clearNewType = () => {
            const clearNewTypeField = (selector) => {
                const obj = {
                    inputDiv: document.querySelector("#new-" + type + ` .${selector}-input-div`),
                    input: document.querySelector("#new-" + type + ` #new-${selector}-field`)
                }
    
                obj.inputDiv.classList.add("hidden")
                obj.input.textContent = ""
            }
            clearNewTypeField("list")
            clearNewTypeField("project")

            const resetSelectors = () => {
                const projects_selector = document.querySelector("#new-" + type + ` #project-field`)
                const list_selector = document.querySelector("#new-" + type + ` #list-field`)


                const resetList = (event) => {        
                    list_selector.innerHTML = "";
                    
                    if (event.target.value != "new") {
                        createNone(list_selector)
                        createOptions(list_selector, projects[event.target.value].list)
                    }
                    else {
                        createNone(list_selector)
                        createNew(list_selector)
                    }

                    list_selector.addEventListener("change", listBehaves)
                }

                const resetProject = () => {
                    projects_selector.innerHTML = ""
                    createOptions(projects_selector, projects)
                    projects_selector.addEventListener("change", projectBehaves)
                }

                resetProject()
            }

            resetSelectors()
        }
        clearNewType()

        document.querySelector("#new-" + type + ` form`).reset()
    })
}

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
note_form.addEventListener("submit", todo) */