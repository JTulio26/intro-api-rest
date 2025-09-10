const API_URL = "https://68bb0de684055bce63f104f9.mockapi.io/api/v1/dispositivos_IoT";
const tableBodyPolling = document.getElementById("tableBodyPolling");
const lastStatusPolling = document.getElementById("lastStatusPolling");

async function loadPollingData() {
  // Obtiene los últimos 10 registros ordenados por id descendente
  const res = await fetch(`${API_URL}?page=1&limit=10&sortBy=id&order=desc`);
  const data = await res.json();

  tableBodyPolling.innerHTML = "";
  data.forEach(item => {
    tableBodyPolling.innerHTML += `
      <tr>
        <td>${item.id}</td>
        <td>${item.status}</td>
        <td>${item.ip}</td>
        <td>${item.date}</td>
      </tr>
    `;
  });

  if (data.length > 0) {
    lastStatusPolling.textContent = data[0].status; // El más reciente
  }
}

setInterval(loadPollingData, 2000);
loadPollingData();
