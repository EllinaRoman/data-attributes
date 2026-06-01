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

let currentSort = 0;

setInterval(() => {
  currentSort++;

  switch (currentSort) {
    case 1:
      allTr.sort((a, b) => Number(a.dataset.id) - Number(b.dataset.id));
      allTr.forEach((tr) => table.append(tr));
      break;

    case 2:
      allTr.sort((a, b) => Number(b.dataset.id) - Number(a.dataset.id));
      allTr.forEach((tr) => table.append(tr));
      break;

    case 3:
      allTr.sort((a, b) => a.dataset.title.localeCompare(b.dataset.title));
      allTr.forEach((tr) => table.append(tr));
      break;

    case 4:
      allTr.sort((a, b) => b.dataset.title.localeCompare(a.dataset.title));
      allTr.forEach((tr) => table.append(tr));
      break;

    case 5:
      allTr.sort((a, b) => Number(a.dataset.year) - Number(b.dataset.year));
      allTr.forEach((tr) => table.append(tr));
      break;

    case 6:
      allTr.sort((a, b) => Number(b.dataset.year) - Number(a.dataset.year));
      allTr.forEach((tr) => table.append(tr));
      break;

    case 7:
      allTr.sort((a, b) => Number(a.dataset.imdb) - Number(b.dataset.imdb));
      allTr.forEach((tr) => table.append(tr));
      break;

    case 8:
      allTr.sort((a, b) => Number(b.dataset.imdb) - Number(a.dataset.imdb));
      allTr.forEach((tr) => table.append(tr));
      break;
  }

  if (currentSort === 8) {
    currentSort = 0;
  }
}, 2000);
