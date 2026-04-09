const tableBody = document.getElementById("tableBody");

const customUser = {
  id: "2022-005006",
  firstName: "John Paul",
  lastName: "Abalde",
  username: "Epong",
  email: "johnpaul.abalde@nmsc.edu.ph",
  address: {
    zipcode: "7200"
  }
};

const fallbackUsers = [
  {
    id: 1,
    name: "Leanne Graham",
    username: "Bret",
    email: "Sincere@april.biz",
    address: { zipcode: "92998-3874" }
  },
  {
    id: 2,
    name: "Ervin Howell",
    username: "Antonette",
    email: "Shanna@melissa.tv",
    address: { zipcode: "90566-7771" }
  },
  {
    id: 3,
    name: "Clementine Bauch",
    username: "Samantha",
    email: "Nathan@yesenia.net",
    address: { zipcode: "59590-4157" }
  },
  {
    id: 4,
    name: "Patricia Lebsack",
    username: "Karianne",
    email: "Julianne.OConner@kory.org",
    address: { zipcode: "53919-4257" }
  },
  {
    id: 5,
    name: "Chelsey Dietrich",
    username: "Kamren",
    email: "Lucio_Hettinger@annie.ca",
    address: { zipcode: "33263" }
  },
  {
    id: 6,
    name: "Mrs. Dennis Schulist",
    username: "Leopoldo_Corkery",
    email: "Karley_Dach@jasper.info",
    address: { zipcode: "23505-1337" }
  },
  {
    id: 7,
    name: "Kurtis Weissnat",
    username: "Elwyn.Skiles",
    email: "Telly.Hoeger@billy.biz",
    address: { zipcode: "58804-1099" }
  },
  {
    id: 8,
    name: "Nicholas Runolfsdottir V",
    username: "Maxime_Nienow",
    email: "Sherwood@rosamond.me",
    address: { zipcode: "45169" }
  },
  {
    id: 9,
    name: "Glenna Reichert",
    username: "Delphine",
    email: "Chaim_McDermott@dana.io",
    address: { zipcode: "76495-3109" }
  },
  {
    id: 10,
    name: "Clementina DuBuque",
    username: "Moriah.Stanton",
    email: "Rey.Padberg@karina.biz",
    address: { zipcode: "31428-2261" }
  }
];

function renderTable(users) {
  const tableData = [customUser, ...users];

  tableBody.innerHTML = tableData
    .map((user) => {
      const nameParts = user.name ? user.name.trim().split(/\s+/) : [];
      const derivedFirstName = nameParts.slice(0, -1).join(" ") || nameParts[0] || "-";
      const derivedLastName = nameParts.slice(-1).join("") || "-";
      const firstName = user.firstName ?? derivedFirstName;
      const lastName = user.lastName ?? derivedLastName;

      return `
        <tr>
          <td>${user.id}</td>
          <td>${lastName}</td>
          <td>${firstName}</td>
          <td>${user.username}</td>
          <td>${user.email}</td>
          <td>${user.address?.zipcode ?? "-"}</td>
        </tr>
      `;
    })
    .join("");
}

renderTable(fallbackUsers);
