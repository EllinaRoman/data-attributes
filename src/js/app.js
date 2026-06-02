const arr = [
  {
    id: 26,
    title: "Побег из Шоушенка",
    imdb: 9.3,
    year: 1994,
  },
  {
    id: 25,
    title: "Крёстный отец",
    imdb: 9.2,
    year: 1972,
  },
  {
    id: 27,
    title: "Крёстный отец 2",
    imdb: 9.0,
    year: 1974,
  },
  {
    id: 1047,
    title: "Тёмный рыцарь",
    imdb: 9.0,
    year: 2008,
  },
  {
    id: 223,
    title: "Криминальное чтиво",
    imdb: 8.9,
    year: 1994,
  },
];

const table = document.querySelector("#table");
if (!table) {
  throw new Error("Элемент #table не найден в DOM");
}

arr.forEach((el) => {
  const tr = document.createElement("tr");
  Object.assign(tr.dataset, el);

  const td = `<td>#${el.id}</td>
  <td>${el.title}</td>
  <td>(${el.year})</td>
  <td>imbd: ${el.imdb.toFixed(2)}</td>`;

  tr.innerHTML = td;
  table.append(tr);
});

const allTr = Array.from(table.querySelectorAll("tr"));
const delay = 2000;
let currentSort = 0;

const sortConfigs = [
  { field: "id", order: "asc" },
  { field: "id", order: "desc" },
  { field: "title", order: "asc" },
  { field: "title", order: "desc" },
  { field: "year", order: "asc" },
  { field: "year", order: "desc" },
  { field: "imdb", order: "asc" },
  { field: "imdb", order: "desc" },
];

const intervalId = setInterval(() => {
  const config = sortConfigs[currentSort];

  allTr.sort((a, b) => {
    const field = config.field;

    if (field === "title") {
      return config.order === "asc"
        ? a.dataset.title.localeCompare(b.dataset.title)
        : b.dataset.title.localeCompare(a.dataset.title);
    }

    return config.order === "asc"
      ? Number(a.dataset[field]) - Number(b.dataset[field])
      : Number(b.dataset[field]) - Number(a.dataset[field]);
  });

  allTr.forEach((tr) => table.append(tr));

  currentSort = (currentSort + 1) % sortConfigs.length;
}, delay);

// при необходимости остановки:
// clearInterval(intervalId);
