const API_URL = "https://68bb0de684055bce63f104f9.mockapi.io/api/v1/dispositivos_IoT";
const tableBody = document.getElementById("tableBody");
const lastStatusEl = document.getElementById("lastStatus");
const form = document.getElementById("deviceForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const status = document.getElementById("status").value;

  const newDevice = {
    name: "Dispositivo IoT",
    status: status,
    ip: "189.203.45.123", // IP simulada
    date: new Date().toLocaleString("es-MX", { timeZone: "America/Mexico_City" })
  };

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newDevice)
  });

  loadData();
  form.reset();
});

async function loadData() {
  // Obtiene los últimos 5 registros ordenados por id descendente
  const res = await fetch(`${API_URL}?page=1&limit=5&sortBy=id&order=desc`);
  const data = await res.json();

  tableBody.innerHTML = "";
  data.forEach(item => {
    tableBody.innerHTML += `
      <tr>
        <td>${item.id}</td>
        <td>${item.status}</td>
        <td>${item.ip}</td>
        <td>${item.date}</td>
      </tr>
    `;
  });

  if (data.length > 0) {
    lastStatusEl.textContent = data[0].status; // El más reciente
  }
}

loadData();
