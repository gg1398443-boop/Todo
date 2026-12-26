import Validate from "./validate.js"

export default function createNote(content) {
    (() => {
        const validator = new Validate(content)

        return validator
            .string()
            .not_empty()
            .result()
    })()

    const display = (content_div) => {
        const note = document.createElement("p")
        note.textContent = content

        content_div.appendChild(note)
    }

    return {
        display
    }
}