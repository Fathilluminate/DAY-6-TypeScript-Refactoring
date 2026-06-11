"use strict";
// ============================================
// DASHBOARD.TS — Day 6
// TypeScript Refactoring dari Day 5
// ============================================
// ── ARRAY OF OBJECTS — dengan static typing ──
// StudentType[] artinya: array yang isinya StudentType
const students = [
    { name: "Dyfano", class: "Full Stack A", score: 88 },
    { name: "Dano", class: "Full Stack B", score: 76 },
    { name: "Gilang", class: "Backend Core", score: 92 },
    { name: "Raynaldi", class: "Full Stack A", score: 85 },
    { name: "Mikhael", class: "Full Stack B", score: 79 },
    { name: "Valen", class: "Backend Core", score: 95 },
    { name: "Fajar", class: "Full Stack A", score: 70 },
    { name: "Naufal", class: "Full Stack B", score: 83 },
    { name: "Mahesa", class: "Backend Core", score: 91 },
    { name: "Irgi", class: "Full Stack A", score: 77 },
];
// ── VARIABLE — dengan typing HTMLElement ─────
const tableBody = document.getElementById("tableBody");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");
const tableWrap = document.getElementById("tableWrap");
const rataRataTabel = document.getElementById("rataRataTabel");
const rataRataCard = document.getElementById("rataRataCard");
const totalSiswa = document.getElementById("totalSiswa");
const nilaiTertinggi = document.getElementById("nilaiTertinggi");
const nilaiTerendah = document.getElementById("nilaiTerendah");
// ── FUNCTION: Score badge class ──────────────
// parameter score: number  → wajib number
// return: string           → selalu kembalikan string
function getScoreClass(score) {
    if (score >= 90)
        return "score-a";
    if (score >= 75)
        return "score-b";
    return "score-c";
}
// ── FUNCTION: Update summary cards ───────────
// parameter data: StudentType[] → wajib array of StudentType
// return: void → tidak mengembalikan nilai
function updateSummary(data) {
    // .reduce() — hitung total score
    const total = data.reduce(function (acc, student) {
        return acc + student.score;
    }, 0);
    const rata = data.length > 0 ? (total / data.length).toFixed(1) : "0";
    // .map() — ambil semua score jadi array of number
    const scores = data.map(function (s) {
        return s.score;
    });
    const max = data.length > 0 ? Math.max(...scores) : 0;
    const min = data.length > 0 ? Math.min(...scores) : 0;
    totalSiswa.textContent = String(data.length);
    nilaiTertinggi.textContent = String(max);
    nilaiTerendah.textContent = String(min);
    rataRataCard.textContent = rata;
    rataRataTabel.textContent = rata;
}
// ── FUNCTION: Render tabel ───────────────────
// parameter data: StudentType[] → wajib array of StudentType
// return: void
function renderTable(data) {
    // .map() — ubah setiap StudentType jadi string HTML
    const rows = data.map(function (student, index) {
        const isMe = student.name === "Muhammad Fatahillah";
        const meBadge = isMe ? '<span class="me-badge">me</span>' : "";
        return ('<tr class="' +
            (isMe ? "highlight" : "") +
            '">' +
            '<td class="td-no">' +
            (index + 1) +
            "</td>" +
            '<td class="td-name">' +
            student.name +
            meBadge +
            "</td>" +
            '<td><span class="kelas-badge">' +
            student.class +
            "</span></td>" +
            '<td class="text-end">' +
            '<span class="score-badge ' +
            getScoreClass(student.score) +
            '">' +
            student.score +
            "</span>" +
            "</td>" +
            "</tr>");
    });
    tableBody.innerHTML = rows.join("");
    if (data.length === 0) {
        emptyState.classList.remove("d-none");
        tableWrap.style.opacity = "0.3";
    }
    else {
        emptyState.classList.add("d-none");
        tableWrap.style.opacity = "1";
    }
    updateSummary(data);
}
// ── EVENT: Search input ───────────────────────
searchInput.addEventListener("input", function () {
    const keyword = searchInput.value.toLowerCase().trim();
    // .filter() — kembalikan StudentType[] yang cocok
    const filtered = students.filter(function (student) {
        return student.name.toLowerCase().includes(keyword);
    });
    renderTable(filtered);
});
// ── Render awal semua data ───────────────────
renderTable(students);
