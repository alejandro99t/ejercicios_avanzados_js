const fantasticFour = [
  "La antorcha humana",
  "Mr. Fantástico",
  "La mujer invisible",
  "La cosa",
];

function swap(firstItem, secondItem) {
  let temp = fantasticFour[firstItem - 1];

  fantasticFour[firstItem - 1] = fantasticFour[secondItem - 1];
  fantasticFour[secondItem - 1] = temp;

  console.log("\nNew Order---->", fantasticFour);
}

console.log("Original Order---->", fantasticFour);

swap(3, 1);
