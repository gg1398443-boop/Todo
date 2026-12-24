function stringToDate(string) {
    function inRange(ranges, values, names) {
        for (i in values) {
            const range = ranges[i]
            if (range[0] == null) {
                continue;
            }

            if (values[i] > range[1]) {
                throw TypeError(`${names[i]} ${values[i]} above maximum threshold (${range[1]}).`)
            }
            else if (values[i] < range[0]) {
                throw TypeError(`${names[i]} ${values[i]} bellow minimum threshold (${range[1]}).`)
            }
        }
    }

    let [date, time] = string.split(" ");

    if (!time) {
        throw TypeError("There is no space between date and time. ")
    };

    date_names = ["year", "month", "day"]
    date_ranges = [[null, null], [1, 12], [1, 31]]
    date = date.split("-");

    inRange(date_ranges, date, date_names)

    for (i in date) {
        date[date_names[i]] = date[i]
        delete date[i]
    }

    for (i in date) {
        if (!date[i]) {
            throw TypeError(`No ${i} provided.`)
        }
    }

    time_names = ["hour", "minute"]
    time_ranges = [[0, 12], [0, 60]]
    time = time.match(/([0-9]+)/gm)

    inRange(time_ranges, time, time_names)

    for (i in time) {
        time[time_names[i]] = time[i]
        delete time[i]
    }

    for (i in time) {
        if (!time[i]) {
            throw TypeError(`No ${i} provided.`)
        }
    }

    const label = string.slice(-2);

    if (!["AM", "PM"].includes(label)) {
        throw TypeError("You have provided a incorrect label in your date");
    }

    const numbers = { ...time, ...date }
    for (i in numbers) {
        if (isNaN(numbers[i])) {
            throw TypeError(`${numbers[i]} is not a number.`)
        }
        else {
            numbers[i] = parseInt(numbers[i]);
        }
    }

    Object.values(numbers).map((value, index) => {
        if (isNaN(value)) {
            throw TypeError(`${value} is not a number.`)
        }
        else {
            return parseInt(value);
        }
    });

    return {
        ...numbers,
        label
    }
}

function createTodo(title, description, dueDate, priority) {
    const filtered = (() => {
        function Validate(param) {
            this.param = param
            this.string = () => {
                if (typeof this.param == "string") {
                    return this
                }
                else {
                    throw TypeError(`${this.param} is not a string`)
                }
            }
            this.not_empty = () => {
                if (this.param.length > 0) {
                    return this
                }
                else {
                    throw TypeError(`Collection is empty (${this.param})`)
                }
            }
            this.date = () => {
                stringToDate(this.param)

                return this
            }
            this.number = () => {
                if (isNaN(this.param)) {
                    throw TypeError(`${this.param} is not a number. `)
                }
                else {
                    return this
                }
            }
            this.integer = () => {
                if (Number.isInteger(this.param)) {
                    return this
                }
                else {
                    throw TypeError(`value (${this.param}) is not an integer.`)
                }
            }
            this.above = (threshold) => {
                if (this.param > threshold) {
                    return this
                }
                else {
                    throw TypeError(`value (${this.param}) bellow minimum threshold (${threshold}).`)
                }
            }
            this.bellow = (threshold) => {
                if (this.param < threshold) {
                    return this
                }
                else {
                    throw TypeError(`value (${this.param}) above maximum threshold (${threshold}).`)
                }
            }
            this.result = () => {
                return this.param
            }
        }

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
            const validator = new Validate(dueDate)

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

    const display = () => {
        // body (temporary)
        const body = document.body

        const wrapper = document.createElement("div");

        // main content div
        const main = document.createElement("div");

        const title_paragraph = document.createElement("span");
        title_paragraph.textContent = title;

        main.appendChild(title_paragraph);


        const divisor_div = document.createElement("span");
        divisor_div.textContent = " - ";

        main.appendChild(divisor_div);


        const dueDate_div = document.createElement("div");
        dueDate_div.textContent = dueDate;

        main.appendChild(dueDate_div);


        const priority_div = document.createElement("div");
        priority_div.textContent = priority;

        main.appendChild(priority_div);

        wrapper.appendChild(main);

        // description div / paragraph

        const description_paragraph = document.createElement("p")
        description_paragraph.textContent = description

        wrapper.appendChild(description_paragraph)


        body.appendChild(wrapper)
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

/* 
module.exports = {
    createTodo,
    stringToDate
}
 */

const todo = createTodo(
    "Walk the Dogs",
    "The dogs are too excited go walk them out",
    "2026-11-23 11:38AM",
    1
)

todo.display()