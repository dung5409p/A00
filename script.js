/* ===== script.js cho Study Planner A00 ===== */

// Khởi tạo dữ liệu trong LocalStorage
function initStorage() {
  if (!localStorage.getItem("studyFormulas")) {
    localStorage.setItem(
      "studyFormulas",
      JSON.stringify({
        math: [],
        physics: [],
        chemistry: [],
      })
    );
  }
}

// Lấy dữ liệu từ LocalStorage
function getData() {
  return JSON.parse(localStorage.getItem("studyFormulas"));
}

// Lưu dữ liệu vào LocalStorage
function saveData(data) {
  localStorage.setItem("studyFormulas", JSON.stringify(data));
}

// Render danh sách công thức ra giao diện
function renderList(subject) {
  let data = getData();
  let listId = subject + "List";
  let list = document.getElementById(listId);
  list.innerHTML = "";
  data[subject].forEach((formula, index) => {
    let li = document.createElement("li");
    li.textContent = formula;
    li.classList.add("fade-in");

    // Nút xóa
    let delBtn = document.createElement("button");
    delBtn.textContent = "Xóa";
    delBtn.style.marginLeft = "10px";
    delBtn.onclick = () => deleteFormula(subject, index);

    // Nút sửa
    let editBtn = document.createElement("button");
    editBtn.textContent = "Sửa";
    editBtn.style.marginLeft = "5px";
    editBtn.onclick = () => editFormula(subject, index);

    li.appendChild(delBtn);
    li.appendChild(editBtn);
    list.appendChild(li);
  });
}

// Thêm công thức
function addFormula(subject) {
  let inputId = subject + "Formula";
  let text = document.getElementById(inputId).value.trim();
  if (text === "") {
    alert("Vui lòng nhập công thức!");
    return;
  }
  let data = getData();
  data[subject].push(text);
  saveData(data);
  document.getElementById(inputId).value = "";
  renderList(subject);
}

// Xóa công thức
function deleteFormula(subject, index) {
  let data = getData();
  data[subject].splice(index, 1);
  saveData(data);
  renderList(subject);
}

// Sửa công thức
function editFormula(subject, index) {
  let data = getData();
  let newFormula = prompt("Sửa công thức:", data[subject][index]);
  if (newFormula !== null && newFormula.trim() !== "") {
    data[subject][index] = newFormula.trim();
    saveData(data);
    renderList(subject);
  }
}

// Tìm kiếm công thức theo từ khóa
function searchFormula(keyword) {
  let data = getData();
  let results = {
    math: [],
    physics: [],
    chemistry: [],
  };
  Object.keys(data).forEach((subject) => {
    data[subject].forEach((formula, index) => {
      if (formula.toLowerCase().includes(keyword.toLowerCase())) {
        results[subject].push(formula);
      }
    });
  });
  return results;
}

// Hiển thị kết quả tìm kiếm
function showSearchResults(keyword) {
  let results = searchFormula(keyword);
  let container = document.getElementById("searchResults");
  container.innerHTML = "<h3>Kết quả tìm kiếm cho: " + keyword + "</h3>";
  Object.keys(results).forEach((subject) => {
    let h4 = document.createElement("h4");
    h4.textContent = subject.toUpperCase();
    container.appendChild(h4);
    let ul = document.createElement("ul");
    results[subject].forEach((f) => {
      let li = document.createElement("li");
      li.textContent = f;
      ul.appendChild(li);
    });
    container.appendChild(ul);
  });
}

// Xuất dữ liệu ra JSON
function exportData() {
  let data = getData();
  let jsonStr = JSON.stringify(data, null, 2);
  let container = document.getElementById("exportArea");
  container.textContent = jsonStr;
}

// Xóa toàn bộ dữ liệu
function clearAll() {
  if (confirm("Bạn có chắc muốn xóa toàn bộ công thức?")) {
    localStorage.removeItem("studyFormulas");
    initStorage();
    renderAll();
  }
}

// Render tất cả các môn
function renderAll() {
  renderList("math");
  renderList("physics");
  renderList("chemistry");
}

// Khởi tạo khi load trang
window.onload = function () {
  initStorage();
  renderAll();

  // Gắn sự kiện cho nút tìm kiếm
  document.getElementById("searchBtn").onclick = () => {
    let keyword = document.getElementById("searchInput").value.trim();
    if (keyword !== "") {
      showSearchResults(keyword);
    }
  };

  // Gắn sự kiện cho nút xuất dữ liệu
  document.getElementById("exportBtn").onclick = exportData;

  // Gắn sự kiện cho nút xóa toàn bộ
  document.getElementById("clearBtn").onclick = clearAll;
};

/* ===== Các hàm phụ trợ để kéo dài code và thêm tính năng ===== */

// Đếm số công thức mỗi môn
function countFormulas(subject) {
  let data = getData();
  return data[subject].length;
}

// Hiển thị số lượng công thức
function showCounts() {
  let container = document.getElementById("counts");
  let data = getData();
  container.innerHTML = `
        <p>Toán: ${data.math.length} công thức</p>
        <p>Vật lý: ${data.physics.length} công thức</p>
        <p>Hóa học: ${data.chemistry.length} công thức</p>
    `;
}

// Tự động cập nhật số lượng sau mỗi thao tác
function updateAfterAction() {
  renderAll();
  showCounts();
}

// Thêm công thức mẫu
function addSampleData() {
  let data = getData();
  data.math.push("(a+b)^2 = a^2 + 2ab + b^2");
  data.physics.push("F = ma");
  data.chemistry.push("n = m/M");
  saveData(data);
  renderAll();
}

// Xóa công thức theo từ khóa
function deleteByKeyword(subject, keyword) {
  let data = getData();
  data[subject] = data[subject].filter((f) => !f.includes(keyword));
  saveData(data);
  renderList(subject);
}

// Xuất dữ liệu ra bảng HTML
function exportTable() {
  let data = getData();
  let container = document.getElementById("exportTable");
  container.innerHTML = "";
  Object.keys(data).forEach((subject) => {
    let h3 = document.createElement("h3");
    h3.textContent = subject.toUpperCase();
    container.appendChild(h3);
    let table = document.createElement("table");
    table.border = "1";
    let trHead = document.createElement("tr");
    let th1 = document.createElement("th");
    th1.textContent = "STT";
    let th2 = document.createElement("th");
    th2.textContent = "Công thức";
    trHead.appendChild(th1);
    trHead.appendChild(th2);
    table.appendChild(trHead);
    data[subject].forEach((f, i) => {
      let tr = document.createElement("tr");
      let td1 = document.createElement("td");
      td1.textContent = i + 1;
      let td2 = document.createElement("td");
      td2.textContent = f;
      tr.appendChild(td1);
      tr.appendChild(td2);
      table.appendChild(tr);
    });
    container.appendChild(table);
  });
}

// Thêm hiệu ứng highlight khi thêm công thức
function highlightNew(subject) {
  let listId = subject + "List";
  let list = document.getElementById(listId);
  if (list.lastChild) {
    list.lastChild.style.background = "yellow";
    setTimeout(() => {
      list.lastChild.style.background = "";
    }, 1000);
  }
}

// Gọi highlight sau khi thêm
function addFormulaWithHighlight(subject) {
  addFormula(subject);
  highlightNew(subject);
}

// Hàm kiểm tra trùng lặp
function isDuplicate(subject, formula) {
  let data = getData();
  return data[subject].includes(formula);
}

// Thêm công thức nhưng tránh trùng
function addUniqueFormula(subject) {}
let inputId = subject + "Formula";
let text = document.getElementById(inputId).value.trim();
if (text === "") {
  alert("Vui lòng nhập công thức!");
  return;
}
if (isDuplicate(subject, text)) {
  alert("Công thức đã tồn tại!");
  return;
}
let data = getData();
data[subject].push(text);
saveData(data);

// Xóa nội dung trong ô nhập sau khi thêm
document.getElementById(subject + "Formula").value = "";

// Render lại danh sách công thức để hiển thị ngay
renderList(subject);

// Cập nhật số lượng công thức
showCounts();

// Highlight công thức mới thêm
highlightNew(subject);
// Hàm thêm công thức duy nhất (không trùng lặp)
function addUniqueFormula(subject) {
  let inputId = subject + "Formula";
  let text = document.getElementById(inputId).value.trim();
  if (text === "") {
    alert("Vui lòng nhập công thức!");
    return;
  }
  if (isDuplicate(subject, text)) {
    alert("Công thức đã tồn tại!");
    return;
  }
  let data = getData();
  data[subject].push(text);
  saveData(data);
  document.getElementById(inputId).value = "";
  renderList(subject);
  showCounts();
  highlightNew(subject);
}

// Hàm xuất dữ liệu ra dạng CSV
function exportCSV() {
  let data = getData();
  let rows = [];
  Object.keys(data).forEach((subject) => {
    data[subject].forEach((f) => {
      rows.push([subject, f]);
    });
  });
  let csvContent =
    "data:text/csv;charset=utf-8," + rows.map((e) => e.join(",")).join("\n");
  let container = document.getElementById("exportCSV");
  container.textContent = csvContent;
}

// Hàm nhập dữ liệu từ JSON
function importData(jsonStr) {
  try {
    let obj = JSON.parse(jsonStr);
    saveData(obj);
    renderAll();
    showCounts();
  } catch (e) {
    alert("Dữ liệu JSON không hợp lệ!");
  }
}

// Hàm lọc công thức theo độ dài
function filterByLength(subject, minLen) {
  let data = getData();
  let filtered = data[subject].filter((f) => f.length >= minLen);
  let container = document.getElementById("filterResults");
  container.innerHTML = "<h3>Kết quả lọc (" + subject + ")</h3>";
  let ul = document.createElement("ul");
  filtered.forEach((f) => {
    let li = document.createElement("li");
    li.textContent = f;
    ul.appendChild(li);
  });
  container.appendChild(ul);
}

// Hàm sắp xếp công thức theo alphabet
function sortFormulas(subject) {
  let data = getData();
  data[subject].sort();
  saveData(data);
  renderList(subject);
}

// Hàm đảo ngược danh sách công thức
function reverseFormulas(subject) {
  let data = getData();
  data[subject].reverse();
  saveData(data);
  renderList(subject);
}

// Hàm xuất dữ liệu ra HTML table có màu
function exportColoredTable() {
  let data = getData();
  let container = document.getElementById("coloredTable");
  container.innerHTML = "";
  Object.keys(data).forEach((subject) => {
    let h3 = document.createElement("h3");
    h3.textContent = subject.toUpperCase();
    container.appendChild(h3);
    let table = document.createElement("table");
    table.border = "1";
    table.style.borderCollapse = "collapse";
    data[subject].forEach((f, i) => {
      let tr = document.createElement("tr");
      tr.style.background = i % 2 === 0 ? "#ecf0f1" : "#bdc3c7";
      let td1 = document.createElement("td");
      td1.textContent = i + 1;
      let td2 = document.createElement("td");
      td2.textContent = f;
      tr.appendChild(td1);
      tr.appendChild(td2);
      table.appendChild(tr);
    });
    container.appendChild(table);
  });
}

// Hàm tìm công thức dài nhất
function longestFormula(subject) {
  let data = getData();
  let longest = "";
  data[subject].forEach((f) => {
    if (f.length > longest.length) longest = f;
  });
  let container = document.getElementById("longestFormula");
  container.textContent = "Công thức dài nhất (" + subject + "): " + longest;
}

// Hàm tìm công thức ngắn nhất
function shortestFormula(subject) {
  let data = getData();
  if (data[subject].length === 0) return;
  let shortest = data[subject][0];
  data[subject].forEach((f) => {
    if (f.length < shortest.length) shortest = f;
  });
  let container = document.getElementById("shortestFormula");
  container.textContent = "Công thức ngắn nhất (" + subject + "): " + shortest;
}

// Hàm đếm tổng số công thức
function totalCount() {
  let data = getData();
  let total = data.math.length + data.physics.length + data.chemistry.length;
  let container = document.getElementById("totalCount");
  container.textContent = "Tổng số công thức: " + total;
}

// Hàm hiển thị tất cả công thức trong một khối
function showAllFormulas() {
  let data = getData();
  let container = document.getElementById("allFormulas");
  container.innerHTML = "";
  Object.keys(data).forEach((subject) => {
    let h3 = document.createElement("h3");
    h3.textContent = subject.toUpperCase();
    container.appendChild(h3);
    let ul = document.createElement("ul");
    data[subject].forEach((f) => {
      let li = document.createElement("li");
      li.textContent = f;
      ul.appendChild(li);
    });
    container.appendChild(ul);
  });
}

// Hàm copy dữ liệu ra clipboard
function copyToClipboard() {
  let data = getData();
  let text = JSON.stringify(data, null, 2);
  navigator.clipboard.writeText(text).then(() => {
    alert("Đã copy dữ liệu vào clipboard!");
  });
}

// Hàm thêm nhiều công thức cùng lúc
function addBatch(subject, formulas) {
  let data = getData();
  formulas.forEach((f) => {
    if (!isDuplicate(subject, f)) {
      data[subject].push(f);
    }
  });
  saveData(data);
  renderList(subject);
  showCounts();
}

// Hàm xóa công thức cuối cùng
function deleteLast(subject) {
  let data = getData();
  data[subject].pop();
  saveData(data);
  renderList(subject);
}

// Hàm xóa công thức đầu tiên
function deleteFirst(subject) {
  let data = getData();
  data[subject].shift();
  saveData(data);
  renderList(subject);
}

// Hàm shuffle công thức
function shuffleFormulas(subject) {
  let data = getData();
  for (let i = data[subject].length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [data[subject][i], data[subject][j]] = [data[subject][j], data[subject][i]];
  }
  saveData(data);
  renderList(subject);
}

// Hàm tìm công thức theo index
function getFormula(subject, index) {
  let data = getData();
  return data[subject][index];
}

// Hàm thay thế công thức theo index
function replaceFormula(subject, index, newFormula) {
  let data = getData();
  if (index >= 0 && index < data[subject].length) {
    data[subject][index] = newFormula;
    saveData(data);
    renderList(subject);
  }
}

// Hàm thêm timestamp khi thêm công thức
function addFormulaWithTime(subject) {
  let inputId = subject + "Formula";
  let text = document.getElementById(inputId).value.trim();
  if (text === "") {
    alert("Vui lòng nhập công thức!");
    return;
  }
  let now = new Date().toLocaleString();
  let data = getData();
  data[subject].push(text + " (thêm lúc: " + now + ")");
  saveData(data);
  document.getElementById(inputId).value = "";
  renderList(subject);
  showCounts();
}
