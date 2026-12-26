import './todo.css';

import Validate, { stringToDate } from "./validate.js"

function convertingdate(datetime) {
  let [date, time] = datetime.split("T")
  let [hour, minute] = time.split(":")
  
  let label;
  if (hour > 12) {
    label = "PM"
    hour = hour - 12
  }
  else {
    label = "AM"
  }
  return [ date, [ hour, minute ].join(":").concat(label) ].join(" ")
}

export default function createTodo(title, description, dueDate, priority) {
    const filtered = (() => {
        const filtered_title = (() => {
            const validator = new Validate(title)

            return validator
                .string()
                .not_empty()
                .result()
        })()

        const filtered_description = (() => {
            const validator = new Validate(description)

            return validator
                .string()
                .not_empty()
                .result()
        })()

        const filtered_dueDate = stringToDate((() => {
            const validator = new Validate(convertingdate(dueDate))

            return validator
                .string()
                .not_empty()
                .date()
                .result()
        })())

        const filtered_priority = (() => {
            const validator = new Validate(priority)

            return validator
                .number()
                .integer()
                .above(0)
                .bellow(4)
                .result()
        })()

        return {
            title: filtered_title,
            description: filtered_description,
            dueDate: filtered_dueDate,
            priority: filtered_priority
        }
    })()

    const display = (content, index) => {
        if (!content) {
            throw TypeError("content is undefined in the display function of todo. (perhaps you query selected the element wrong?)")
        }

        const wrapper = document.createElement("div");
        wrapper.id = `wrapper-${index}`;
        wrapper.classList.add("todo-div");

        // main content div
        const main = document.createElement("div");
        main.id = "main-content"

        const title_div = document.createElement("div");
        title_div.id = "title-div"

        const checkbox = document.createElement("input")
        checkbox.setAttribute("type", "checkbox");

        title_div.appendChild(checkbox);

        title_div.addEventListener("click", () => {
            console.log("clicked")
            const description = document.querySelector(`#wrapper-${index} > #description`)
            description.classList.toggle("hidden")
        })

        const title_paragraph = document.createElement("span");
        title_paragraph.textContent = title;
        title_paragraph.id = "title"

        title_div.appendChild(title_paragraph);

        main.appendChild(title_div)

        const info_wrapper = document.createElement("div");
        info_wrapper.id = "infoWrapper"

        const dueDate_span = document.createElement("span");
        const current = new Date()

        let date_display = []
        if (current.getFullYear() != filtered.dueDate.year) {
            date_display.push(filtered.dueDate.year)
            date_display.push(filtered.dueDate.month)
            date_display.push(filtered.dueDate.day)
        }
        if ((current.getMonth() + 1) != filtered.dueDate.month) {
            date_display.push(filtered.dueDate.month)
            date_display.push(filtered.dueDate.day)
        }
        if (current.getDate() != filtered.dueDate.day) {
            date_display.push(filtered.dueDate.day)
        }

        dueDate_span.textContent =
            date_display.join("-") +
            " " +
            filtered.dueDate.hour +
            ":" +
            filtered.dueDate.minute +
            filtered.dueDate.label;

        dueDate_span.id = "dueDate"

        info_wrapper.appendChild(dueDate_span);


        const priority_div = document.createElement("div");
        priority_div.textContent = "P" + priority;
        priority_div.id = "priority"
        if (priority == 1) {
            priority_div.classList.add("red")
        }
        else if (priority == 2) {
            priority_div.classList.add("yellow")
        }
        else if (priority == 3) {
            priority_div.classList.add("green")
        }

        info_wrapper.appendChild(priority_div);

        main.appendChild(info_wrapper)

        wrapper.appendChild(main);

        const description_paragraph = document.createElement("p")
        description_paragraph.textContent = description
        description_paragraph.id = "description"

        wrapper.appendChild(description_paragraph)

        content.appendChild(wrapper)
    }

    const toggable = () => {
        let value = false

        const get = () => {
            return value
        }

        const toggle = () => {
            value = !value
        }

        return {
            get,
            toggle
        }
    }

    let collapsedState = toggable();
    let value = toggable();

    return {
        display,
        value
    }
}