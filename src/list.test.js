import createList from "./list"
import createTodo from "./todo"

it("accepts todos in it", () => {
    const list = createList()

    expect(() => list.add(5)).not.toThrow()
})