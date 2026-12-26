export function stringToDate(string) {
    function inRange(ranges, values, names) {
        for (let i in values) {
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

    const date_names = ["year", "month", "day"]
    const date_ranges = [[null, null], [1, 12], [1, 31]]
    date = date.split("-");

    inRange(date_ranges, date, date_names)

    for (let i in date) {
        date[date_names[i]] = date[i]
        delete date[i]
    }

    for (let i in date) {
        if (!date[i]) {
            throw TypeError(`No ${i} provided.`)
        }
    }

    const time_names = ["hour", "minute"]
    const time_ranges = [[0, 12], [0, 60]]
    time = time.match(/([0-9]+)/gm)

    inRange(time_ranges, time, time_names)

    for (let i in time) {
        time[time_names[i]] = time[i]
        delete time[i]
    }

    for (let i in time) {
        if (!time[i]) {
            throw TypeError(`No ${i} provided.`)
        }
    }

    const label = string.slice(-2);

    if (!["AM", "PM"].includes(label)) {
        throw TypeError("You have provided a incorrect label in your date");
    }

    const numbers = { ...time, ...date }
    for (let i in numbers) {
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

export default function Validate(param) {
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
        if (Number.isInteger(parseInt(this.param))) {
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