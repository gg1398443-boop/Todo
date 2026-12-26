import createList from "./list"
import createTodo from "../core/todo"

it("accepts todos in it", () => {
    const list = createList()

    expect(() => list.add(5)).not.toThrow()
})

it("removes todos in it", () => {
    const list = createList()
    const index = list.add(5)
    list.remove(index)

    expect(list.list).toEqual([])
})