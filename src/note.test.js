import createNote from "./note"

describe('note', () => {
    describe("content", () => {
        it("denies if content is not a string", () => {
            expect(() => createNote(123)).toThrow(/not a string/)
        })
        it("denies if string is empty", () => {

        })
    })
})