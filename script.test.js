describe('stringToDate()', () => {
    const stringToDate = require('./script.js').stringToDate

    it('works', () => {
        expect(stringToDate("2026-11-23 11:38AM")).toEqual({
            year: 2026,
            month: 11,
            day: 23,
            hour: 11,
            minute: 38,
            label: "AM"
        })
    })

    it('does not work if one of the values is string', () => {
        expect(() => stringToDate("2026-LOL-23 11:38AM")).toThrow(/not a number/)
    })
})

describe('Todo Object', () => {
    const createTodo = require('./script.js').createTodo

    // TODO:
    // create constructor tests
    // such as valid formats, does give error, does not give error, etc..
    describe('title', () => {
        it('does not work if title is not string', () => {
            expect(() => createTodo(
                67,
                "The dogs are too excited go walk them out",
                "2026-11-23 11:38AM",
                1
            )).toThrow(TypeError)
        })
        it('does not work if title is empty string', () => {
            expect(() => createTodo(
                "",
                "The dogs are too excited go walk them out",
                "2026-11-23 11:38AM",
                1
            )).toThrow(TypeError)
        })
        it('works if title if title is non-empty string', () => {
            expect(() => createTodo(
                "Who let the dogs out?",
                "The dogs are too excited go walk them out",
                "2026-11-23 11:38AM",
                1
            )).not.toThrow(TypeError)
        })
    })

    describe('description', () => {
        it('fails when not a string', () => {
            expect(() => createTodo(
                "Who Let The Dogs Out?",
                {},
                "2026-11-23 11:38AM",
                1
            )).toThrow(/not a string/)
        })
        it('fails when string empty', () => {
            expect(() => createTodo(
                "Who Let The Dogs Out?",
                "",
                "2026-11-23 11:38AM",
                1
            )).toThrow(/is empty/)
        })
        it('works otherwise', () => {
            expect(() => createTodo(
                "Who Let The Dogs Out?",
                "Oh my dog!",
                "2026-11-23 11:38AM",
                1
            )).not.toThrow()
        })
    })

    describe('dueDate', () => {
        it('fails when not a string', () => {
            expect(() => createTodo(
                "Who Let The Dogs Out?",
                "Oh my dog!",
                [],
                1
            )).toThrow(/not a string/)
        })
        it('fails when string empty', () => {
            expect(() => createTodo(
                "Who Let The Dogs Out?",
                "SHUT UP!",
                "",
                1
            )).toThrow(/is empty/)
        })

        describe('formatting', () => {
            it('does not allow month out of range', () => {
                expect(() => createTodo(
                    "Who Let The Dogs Out?",
                    "Oh my dog!",
                    "2026-67-23 11:38AM",
                    1
                )).toThrow(/month.*above.*threshold/)
            })
            it('does not allow day out of range', () => {
                expect(() => createTodo(
                    "Who Let The Dogs Out?",
                    "Oh my dog!",
                    "2026-11-67 11:38AM",
                    1
                )).toThrow(/day.*above.*threshold/)
            })

            it('does not allow incorrect labels', () => {
                expect(() => createTodo(
                    "Who Let The Dogs Out?",
                    "Oh my dog!",
                    "2026-11-23 11:38DM",
                    1
                )).toThrow(/incorrect label/)
            })

            it('does not allow incorrect hours', () => {
                expect(() => createTodo(
                    "Who Let The Dogs Out?",
                    "Oh my dog!",
                    "2026-11-23 67:38AM",
                    1
                )).toThrow(/hour.*above.*threshold/)
            })

            it('does not allow incorrect hours', () => {
                expect(() => createTodo(
                    "Who Let The Dogs Out?",
                    "Oh my dog!",
                    "2026-11-23 11:67AM",
                    1
                )).toThrow(/minute.*above.*threshold/)
            })
        })

        it('works otherwise', () => {
            expect(() => createTodo(
                "Who Let The Dogs Out?",
                "Oh my dog!",
                "2026-11-23 11:38AM",
                1
            )).not.toThrow()
        })
    })

    describe('priority', () => {
        it('only accepts numbers', () => {
            expect(() => createTodo(
                "Who Let The Dogs Out?",
                "Oh my dog!",
                "2026-11-23 11:38AM",
                "bruh"
            )).toThrow(/not a number/)
        })
        it('only accepts numbers above 1', () => {
            expect(() => createTodo(
                "Who Let The Dogs Out?",
                "Oh my dog!",
                "2026-11-23 11:38AM",
                0
            )).toThrow(/threshold/)
        })
        it('only accepts numbers bellow 4', () => {
            expect(() => createTodo(
                "Who Let The Dogs Out?",
                "Oh my dog!",
                "2026-11-23 11:38AM",
                4
            )).toThrow(/threshold/)
        })
        it('must be an integer', () => {
            expect(() => createTodo(
                "Who Let The Dogs Out?",
                "Oh my dog!",
                "2026-11-23 11:38AM",
                2.1
            )).toThrow(/not an integer/)
        })
    })

    describe('toggle()', () => {
        it('toggles the _value of the todo', () => {
            const todo = createTodo(
                "Walk the Dogs",
                "The dogs are too excited go walk them out",
                "2026-11-23 11:38AM",
                1
            )
            todo.value.toggle()
            expect(todo.value.get()).toBe(true)
        })
    })
})