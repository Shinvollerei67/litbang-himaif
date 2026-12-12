// Public snapshot: aggregate counts only. Each dimension is a separate partition.
export type Segment = readonly [present: number, absent: number, unresolved: number];
export type Distribution = readonly [number, number, number, number, number];
export const groups = {
  cat: { "Mahasiswa UBSI": [46,18,2], Umum: [10,7,2], Ormawa: [5,0,3] },
  camp: {
    Kramat: [18,7,1], Kaliabang: [17,5,0], Margonda: [8,3,0], Slipi: [1,1,0],
    Ciledug: [0,1,0], Jatiwaringin: [0,1,0], Cibitung: [1,0,0], Pemuda: [1,0,0], Cengkareng: [0,0,1],
  },
  sem: {
    "Semester 2": [36,11,1], "Semester 4": [4,4,0], "Semester 6": [4,1,0],
    "Semester 8": [1,1,0], "Camaba UBSI": [1,1,1],
  },
  pro: {
    Informatika: [26,11,1], RPL: [6,2,0], "Teknologi Informasi": [6,1,0],
    "Sistem Informasi": [2,1,0], Manajemen: [2,1,0], "Ilmu Komunikasi": [2,0,0],
    Akuntansi: [0,1,1], "Teknik Elektro": [1,1,0], "Lainnya/tidak jelas": [1,0,0],
  },
  day: {
    "24/07/2026": [17,3,0], "25/07/2026": [4,1,0], "26/07/2026": [2,0,0],
    "27/07/2026": [7,2,1], "28/07/2026": [3,5,1], "29/07/2026": [12,4,0],
    "30/07/2026": [5,4,0], "31/07/2026": [11,6,5],
  },
} as const satisfies Record<string, Record<string, Segment>>;
export type Dimension = keyof typeof groups;
export const dimensions = {
  cat: "Kategori peserta", camp: "Kampus UBSI", sem: "Semester UBSI", pro: "Program studi UBSI", day: "Tanggal daftar",
};

export const labels = [
  "Penilaian keseluruhan", "Kualitas materi", "Relevansi / ekspektasi", "Pelayanan panitia",
  "Fasilitas pendukung", "Kenyamanan ruangan", "Kemampuan narasumber", "Manfaat pengembangan skill",
  "Durasi / waktu", "Rekomendasi ke teman",
];
export const ratings = {
  verified: [
    [0,1,7,12,33], [0,0,4,10,39], [0,0,4,14,35], [1,1,5,13,33], [1,1,5,19,27],
    [0,1,5,19,28], [0,1,7,10,35], [0,0,6,10,37], [1,2,6,17,27], [0,1,9,13,30],
  ],
  noTest: [
    [0,1,9,16,37], [0,0,5,15,43], [0,0,6,19,38], [1,1,7,17,37], [1,1,7,26,28],
    [0,1,7,25,30], [0,1,8,15,39], [0,0,7,17,39], [1,2,7,25,28], [0,1,10,20,32],
  ],
  raw: [
    [0,1,9,16,38], [0,0,5,15,44], [0,0,6,19,39], [1,1,7,17,38], [1,1,7,26,29],
    [0,1,7,25,31], [0,1,8,15,40], [0,0,7,17,40], [1,2,7,25,29], [0,1,10,20,33],
  ],
} as const satisfies Record<string, Distribution[]>;
export type Scope = keyof typeof ratings;
export const scopes = { verified: "Terhubung hadir", noTest: "Tanpa uji", raw: "Semua respons" };
export const themes = {
  "Konsumsi / pembagian": 4, "Waktu / rundown": 3, "Materi / interaksi": 3,
  "Fasilitas proyektor": 1, "Informasi sertifikat": 1,
};
export const sum = (values: readonly number[]) => values.reduce((a,b) => a+b, 0);
export const decimal = (value: number, digits = 2) => value.toFixed(digits).replace(".", ",");
export const pct = (n: number, base: number) => base ? `${decimal(100*n/base,1)}%` : "—";
export const mean = (counts: Distribution) => sum(counts.map((n,i) => n*(i+1))) / sum(counts);
export const score = (counts: Distribution) => decimal(mean(counts));

export function segments(key: Dimension) {
  return Object.entries<Segment>(groups[key]).map(([name, counts]) => {
    const [present, absent, unresolved] = counts;
    return { name, counts, present, absent, unresolved, total: sum(counts), matched: present+absent, rate: pct(present,present+absent) };
  });
}
export const registrations = sum(segments("cat").map(row => row.total));
export const days = segments("day").map((row,i,rows) => ({
  date: row.name.slice(0,2), daily: row.total, cumulative: sum(rows.slice(0,i+1).map(d => d.total)),
}));
export const attendance = { present: 67, absent: 26 };
export const attendanceRows = sum(Object.values(attendance));
export const matched = sum(segments("cat").map(row => row.matched));
export const links = {
  "Berstatus hadir": 53, "Berstatus tidak hadir": 5,
  "Presensi belum cocok": 3, "Pendaftaran tidak ditemukan": 3,
};
export const audit = {
  "Pendaftaran": registrations, "Baris presensi": attendanceRows,
  "Pendaftaran cocok dengan presensi": matched, "Pendaftaran belum cocok": registrations-matched,
  "Nama kosong setelah normalisasi": 1, "Kelompok nama ganda di presensi": 1,
  "Respons cocok lewat email isian": 55, "Respons cocok lewat nama": 6,
  "Dugaan entri uji (bagian dari respons tanpa pendaftaran)": 1,
  "Kolom komentar terisi": 47,
};
export const verified = sum(ratings.verified[0]);
export const raw = sum(ratings.raw[0]);
export const attendanceRate = pct(attendance.present,attendanceRows);
export function scenario(target: number) {
  const needed = Math.ceil(registrations * target / 100);
  return { needed, extra: needed-attendance.present, actual: pct(needed,registrations) };
}

// Two-sided Fisher test: sum tables with fixed margins no more likely than the observed one.
function choose(n: number,k: number) {
  let product = 1;
  for (let i=1; i<=Math.min(k,n-k); i++) product = product * (n-i+1) / i;
  return product;
}
export function fisher(a: number,b: number,c: number,d: number) {
  const weight = (i: number) => choose(a+c,i)*choose(b+d,a+b-i);
  const observed = weight(a);
  let tails = 0, total = 0;
  for(let i=Math.max(0,a-d); i<=Math.min(a+b,a+c); i++) {
    const w = weight(i);
    total += w;
    if(w <= observed*(1+1e-12)) tails += w;
  }
  return tails/total;
}
const [second, fourth, sixth, eighth] = segments("sem");
const later = [fourth, sixth, eighth];
const present = sum(later.map(row => row.present));
const absent = sum(later.map(row => row.absent));
export const comparison = [second, {name: "Semester 4–8", present, absent, matched: present+absent, rate:pct(present,present+absent)}];
export const pValue = fisher(second.present,second.absent,present,absent);
export const difference = 100*(second.present/second.matched - present/(present+absent));

export function aggregateCsv() {
  const rows: (string | number)[][] = [
    ["Dataset","Kelompok","Jumlah","Hadir","Tidak hadir","Belum cocok","Skor 1","Skor 2","Skor 3","Skor 4","Skor 5"],
    ["Presensi","Daftar resmi",attendanceRows,attendance.present,attendance.absent],
  ];
  for (const k of Object.keys(groups) as Dimension[]) {
    for (const r of segments(k)) rows.push([dimensions[k],r.name,r.total,...r.counts]);
  }
  for (const key of Object.keys(ratings) as Scope[]) {
    ratings[key].forEach((dist,i) => rows.push([`Feedback: ${scopes[key]}`,labels[i],sum(dist),"","","",...dist]));
  }
  for(const [group,values] of Object.entries({Audit:audit, "Klasifikasi feedback":links, Tema:themes})) {
    for(const [label,value] of Object.entries(values)) rows.push([group,label,value]);
  }
  return "\ufeff"+rows.map(row => rows[0].map((_,i) => `"${String(row[i] ?? "").replaceAll('"','""')}"`).join(",")).join("\r\n");
}
