const mainCharacters = [
  "Luke",
  "Leia",
  "Han Solo",
  "Chewbacca",
  "Rey",
  "Anakin",
  "Obi-Wan",
];

//4.1
function findArrayIndex(array, text) {
  return array.findIndex(
    (element) => element.toLowerCase() === text.toLowerCase()
  );
}

//4.2
function removeItem(array, text) {
  const itemPosition = findArrayIndex(array, text);
  array.splice(itemPosition, 1);
  console.log(array);
}

removeItem(mainCharacters, "rey");
