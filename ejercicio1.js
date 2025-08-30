const movies = [
  {
    title: "Bracula: Condemor II",
    duration: 192,
    categories: ["comedia", "aventura"],
  },
  {
    title: "Spider-Man: No Way Home",
    duration: 122,
    categories: ["aventura", "acción"],
  },
  {
    title: "The Voices",
    duration: 223,
    categories: ["comedia", "thriller"],
  },
  {
    title: "Shrek",
    duration: 111,
    categories: ["comedia", "aventura", "animación"],
  },
];

let categories = [];

for (const movie of movies) {
  movie.categories.forEach((categorie) => {
    if (!categories.includes(categorie)) {
      categories.push(categorie);
    }
  });
}

console.log("All categories: ", categories);
