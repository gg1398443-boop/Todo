import Validate from "./validate.js"

export default function createNote(content) {
    (() => {
        const validator = new Validate(content)

        return validator
            .string()
            .not_empty()
            .result()
    })()

    const display = () => {
        const note = document.createElement("p")
        note.textContent = content

        document.body.appendChild()
    }
}