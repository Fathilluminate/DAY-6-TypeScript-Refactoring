// ============================================
// DASHBOARD.TS — Day 6
// TypeScript Refactoring dari Day 5
// ============================================

// ── INTERFACE — definisi struktur data siswa ─
// Ini yang membedakan TS dari JS biasa
// Setiap object student WAJIB punya properti ini
// dengan tipe yang sudah ditentukan
interface StudentType {
  name: string; // harus string
  class: string; // harus string
  score: number; // harus number
}

// ── ARRAY OF OBJECTS — dengan static typing ──
// StudentType[] artinya: array yang isinya StudentType
const students: StudentType[] = [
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
const tableBody = document.getElementById("tableBody") as HTMLElement;
const searchInput = document.getElementById("searchInput") as HTMLInputElement;
const emptyState = document.getElementById("emptyState") as HTMLElement;
const tableWrap = document.getElementById("tableWrap") as HTMLElement;
const rataRataTabel = document.getElementById("rataRataTabel") as HTMLElement;
const rataRataCard = document.getElementById("rataRataCard") as HTMLElement;
const totalSiswa = document.getElementById("totalSiswa") as HTMLElement;
const nilaiTertinggi = document.getElementById("nilaiTertinggi") as HTMLElement;
const nilaiTerendah = document.getElementById("nilaiTerendah") as HTMLElement;

// ── FUNCTION: Score badge class ──────────────
// parameter score: number  → wajib number
// return: string           → selalu kembalikan string
function getScoreClass(score: number): string {
  if (score >= 90) return "score-a";
  if (score >= 75) return "score-b";
  return "score-c";
}

// ── FUNCTION: Update summary cards ───────────
// parameter data: StudentType[] → wajib array of StudentType
// return: void → tidak mengembalikan nilai
function updateSummary(data: StudentType[]): void {
  // .reduce() — hitung total score
  const total: number = data.reduce(function (
    acc: number,
    student: StudentType,
  ): number {
    return acc + student.score;
  }, 0);

  const rata: string = data.length > 0 ? (total / data.length).toFixed(1) : "0";

  // .map() — ambil semua score jadi array of number
  const scores: number[] = data.map(function (s: StudentType): number {
    return s.score;
  });

  const max: number = data.length > 0 ? Math.max(...scores) : 0;
  const min: number = data.length > 0 ? Math.min(...scores) : 0;

  totalSiswa.textContent = String(data.length);
  nilaiTertinggi.textContent = String(max);
  nilaiTerendah.textContent = String(min);
  rataRataCard.textContent = rata;
  rataRataTabel.textContent = rata;
}

// ── FUNCTION: Render tabel ───────────────────
// parameter data: StudentType[] → wajib array of StudentType
// return: void
function renderTable(data: StudentType[]): void {
  // .map() — ubah setiap StudentType jadi string HTML
  const rows: string[] = data.map(function (
    student: StudentType,
    index: number,
  ): string {
    const isMe: boolean = student.name === "Muhammad Fatahillah";
    const meBadge: string = isMe ? '<span class="me-badge">me</span>' : "";

    return (
      '<tr class="' +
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
      "</tr>"
    );
  });

  tableBody.innerHTML = rows.join("");

  if (data.length === 0) {
    emptyState.classList.remove("d-none");
    tableWrap.style.opacity = "0.3";
  } else {
    emptyState.classList.add("d-none");
    tableWrap.style.opacity = "1";
  }

  updateSummary(data);
}

// ── EVENT: Search input ───────────────────────
searchInput.addEventListener("input", function (): void {
  const keyword: string = searchInput.value.toLowerCase().trim();

  // .filter() — kembalikan StudentType[] yang cocok
  const filtered: StudentType[] = students.filter(function (
    student: StudentType,
  ): boolean {
    return student.name.toLowerCase().includes(keyword);
  });

  renderTable(filtered);
});

// ── Render awal semua data ───────────────────
renderTable(students);
