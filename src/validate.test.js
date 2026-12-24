import { stringToDate } from "./validate.js"

describe('stringToDate()', () => {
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