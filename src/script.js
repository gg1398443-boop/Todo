import createTodo from "./components/core/todo.js";
import createNote from "./components/core/note.js";
import createList from "./components/complex/list.js"
import createProject from "./components/complex/project.js"
import './menu_logic.js';
import './form_logic.js'

const default_project = createProject("Home")
default_project.display(true)