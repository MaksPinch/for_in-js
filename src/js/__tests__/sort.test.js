import orderByProps from "../../index";

test("отсортировать по sortOrder, а затем по алфавиту", () => {
  const obj = { name: "мечник", health: 10, level: 2, attack: 80, defence: 40 };
  const result = orderByProps(obj, ["name", "level"]);
  const expected = [
    { key: "name", value: "мечник" }, // порядок взят из массива с ключами
    { key: "level", value: 2 }, // порядок взят из массива с ключами
    { key: "attack", value: 80 }, // порядок по алфавиту (т.к. в массиве с ключами нет значения "attack")
    { key: "defence", value: 40 }, // порядок по алфавиту (т.к. в массиве с ключами нет значения "defence")
    { key: "health", value: 10 }, // порядок по алфавиту (т.к. в массиве с ключами нет значения "health")
  ];
  expect(result).toEqual(expected);
});

test("должен игнорировать ключи из sortOrder, которых нет в объекте", () => {
  const obj = { name: "мечник" };
  const sortOrder = ["name", "level"];
  const result = orderByProps(obj, sortOrder);
  expect(result).toEqual([{ key: "name", value: "мечник" }]);
});

test("должен работать, если массив sortOrder пустой", () => {
  const obj = { b: 2, a: 1 };
  const sortOrder = [];
  const result = orderByProps(obj, sortOrder);
  expect(result).toEqual([
    { key: "a", value: 1 },
    { key: "b", value: 2 },
  ]);
});

test("должен пропускать свойства из прототипа", () => {
  const proto = { prototypeProp: "я из прототипа" };
  const obj = Object.create(proto);
  obj.name = "мечник";
  const result = orderByProps(obj, ["name"]);
  expect(result).toEqual([{ key: "name", value: "мечник" }]);
});
