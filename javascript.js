<script>
const tbody = document.getElementById("tbody");
const monthTitle = document.getElementById("monthTitle");

const today = new Date();
const year = today.getFullYear();
const month = today.getMonth();
const daysInMonth = new Date(year, month + 1, 0).getDate();

const monthNames = [
  "Januari","Februari","Maret","April","Mei","Juni",
  "Juli","Agustus","September","Oktober","November","Desember"
];

monthTitle.innerText = "Rekap DUP SPNA - " + monthNames[month];

const columns = [
  "erik_mitra", "erik_tf",
  "itang_mitra", "itang_tf",
  "edi_mitra", "edi_tf",
  "indra_cta", "indra_mmk",
  "fikri", "reza"
];

function saveData() {
  const data = [];

  document.querySelectorAll("tbody tr.data-row").forEach(row => {
    const rowData = {};
    columns.forEach(col => {
      rowData[col] = row.querySelector(`[data-col="${col}"]`).value || "";
    });
    data.push(rowData);
  });

  localStorage.setItem("rekap_dup_spna", JSON.stringify(data));
}

function loadData() {
  return JSON.parse(localStorage.getItem("rekap_dup_spna")) || [];
}

function hitungTotal(row) {
  let total = 0;

  columns.forEach(col => {
    const value = parseInt(row.querySelector(`[data-col="${col}"]`).value) || 0;
    total += value;
  });

  row.querySelector(".total").innerText = total;
  hitungTotalBulan();
}

function hitungTotalBulan() {
  let grandTotal = 0;

  document.querySelectorAll(".total").forEach(cell => {
    grandTotal += parseInt(cell.innerText) || 0;
  });

  document.getElementById("grandTotal").innerText = grandTotal;
}

const savedData = loadData();

for (let i = 1; i <= daysInMonth; i++) {
  const tr = document.createElement("tr");
  tr.classList.add("data-row");

  tr.innerHTML = `
    <td class="tanggal">${i}</td>
    ${columns.map(col => `
      <td>
        <input type="number" data-col="${col}" value="${savedData[i - 1]?.[col] || ""}">
      </td>
    `).join("")}
    <td class="total">0</td>
  `;

  tbody.appendChild(tr);

  tr.querySelectorAll("input").forEach(input => {
    input.addEventListener("input", () => {
      hitungTotal(tr);
      saveData();
    });
  });

  hitungTotal(tr);
}

const totalRow = document.createElement("tr");
totalRow.innerHTML = `
  <td colspan="11" class="total-bulan">TOTAL BULANAN</td>
  <td id="grandTotal" class="total-bulan">0</td>
`;

tbody.appendChild(totalRow);
hitungTotalBulan();
</script>