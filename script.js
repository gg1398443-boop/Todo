function stringToDate(string) {
    function inRange(ranges, values) {
        for (i in values) {
            const range = ranges[i]
            if (values[i] > range[1]) {
                throw TypeError(`${i} above maximum threshold (${range[1]}).`)
            }
            else if (values[i] < range[0]) {
                throw TypeError(`${i} bellow minimum threshold (${range[1]}).`)
            }
        }
    }

    let [date, time] = string.split(" ");

    if (!time) {
        throw TypeError("There is no space between date and time. ")
    };

    date_names = ["year", "month", "day"]
    time_ranges = [[null, null], [1, 12], [1, 31]]
    date = date.split("-");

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

    for (i in time) {
        time[time_names[i]] = time[i]
        delete time[i]
    }

    inRange(time_ranges, time)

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
            this.result = () => {
                return this.param
            }
        }

        // Object.assign(Validate.prototype, validatorPrototype);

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

        return {
            title,
        }
    })()

    const filtered_title = filtered.title

    let collapsedState = false;
    let value = (() => {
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
    })();

    return {
        value
    }
}

module.exports = {
    createTodo,
    stringToDate
}