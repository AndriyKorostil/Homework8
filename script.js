let arr = ["Mango", "Poly", "Kiwi", "Ajax"];
let result = "";

for (let i = 0; i < arr.length; i++) {
  result += arr[i];
  if (i < arr.length - 1) {
    result += ", ";
  }
}

console.log("1 через for:", result);

let cards = ["Карточка 1", "Карточка 2", "Карточка 3", "Карточка 4"];
console.log("Початкові картки:", cards);

let indexToDelete = cards.indexOf("Карточка 3");
if (indexToDelete !== -1) {
  cards.splice(indexToDelete, 1);
}

// 4. Додати картку (наприклад, після першої)
cards.splice(1, 0, "Нове завдання");
console.log("Після додавання:", cards);

cards.splice(2, 1, "Оновлене завдання");
console.log("Після оновлення:", cards);