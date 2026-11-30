const fs = require("fs");

const list = [["Andi",18],["Budi",20],["Citra",22],["Dina",18],["Eko",24],["Fajar",21],["Gita",20],["Hani",18],["Iwan",20],["Joko",18],["Kiki",24],["Lia",20],["Maya",18],["Nina",22],["Oki",20],["Putri",18],["Qila",18],["Rudi",21],["Salsa",18],["Tino",18]];
const rows = list.map(([nama, max_sks], i) => ({
  id: i + 1,
  nama,
  nim: `M${String(i + 1).padStart(4, "0")}`,
  max_sks,
  kelasId: (i % 2) + 1,
}));

fs.writeFileSync("db/mahasiswa.json", JSON.stringify(rows, null, 2));
console.log("Berhasil menulis 20 data ke db/mahasiswa.json!");
