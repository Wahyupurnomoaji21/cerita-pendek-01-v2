// "Perahu Kertas yang Pulang" — cerita pendek orisinal Bahasa Indonesia.
//
// Kirana mengirim kata-kata yang tak berani ia ucapkan lewat perahu
// kertas di selokan depan rumah. Suatu sore, sebuah perahu pulang
// melawan arus — dan di lambungnya ada jawaban dari sahabat yang
// sudah tiga hari mendiamkannya. Satu gambar yang kuat (selokan hujan
// penuh perahu kertas), satu busur emosi (bersalah → harap → lega),
// satu momen menohok (perahu melawan arus), akhir hangat.
//
// Gate kompetisi: /output/entry.txt harus UTF-8, 1-1000 karakter,
// bukan hanya whitespace. Program berhenti keras SEBELUM menulis
// apa pun bila cerita di luar batas, supaya grader tidak pernah
// menerima file yang tidak valid. File ditulis TANPA newline akhir,
// jadi isi file persis sama dengan teks cerita di bawah ini.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const STORY = `Setiap hujan reda, Kirana melipat lembar ulangan matematikanya menjadi perahu kertas. Di lambungnya ia menulis satu kata yang tak berani ia ucapkan keras-keras.

“Maaf,” tulisnya hari itu, untuk Lila — sahabatnya yang kotak krayonnya ia jatuhkan sampai pecah tiga hari lalu, dan sejak itu tak mau bicara dengannya.

Perahu itu meluncur di selokan depan rumah, berputar, lalu lenyap di mulut gorong-gorong, seperti semua perahu sebelumnya.

Sore itu, ketika hujan kedua turun, sesuatu bergerak melawan arus: sebuah perahu kertas meluncur naik, menabrak aliran, dan berhenti tepat di depan sandal Kirana. Di lambungnya, dengan tulisan yang bukan tulisannya: “Tidak apa-apa.”

Kirana menatap ke ujung gang. Di sana, di bawah atap seng yang menetes, Lila berdiri basah kuyup, memegang setumpuk perahu kertas — semuanya bertuliskan balasan.

Malam itu selokan depan rumah mereka penuh perahu kertas. Dan di perahu terakhir yang Kirana lipat, hanya ada dua kata: “Main lagi, ya?”`;

const GATE_MIN = 1;
const GATE_MAX = 1000;

function countCharacters(text: string): number {
  return [...text].length;
}

function assertGate(text: string): void {
  const chars = countCharacters(text);
  if (chars < GATE_MIN || chars > GATE_MAX) {
    throw new Error(
      `cerita ${chars} karakter, di luar batas ${GATE_MIN}-${GATE_MAX}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("cerita kosong atau hanya whitespace");
  }
  if (text.endsWith("\n")) {
    throw new Error("cerita diakhiri newline — isi file harus persis teks");
  }
}

function resolveTarget(): string {
  // Jalur output dibangun dari MAKEFUN_OUTPUT_DIR; direktori program
  // sendiri diturunkan dari import.meta.url supaya tidak ada relative
  // path yang rapuh saat grader menjalankan dari direktori lain.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir || outDir.trim().length === 0) {
    throw new Error("MAKEFUN_OUTPUT_DIR belum diset");
  }
  return resolve(outDir, "entry.txt");
}

function main(): void {
  const entry = STORY;
  assertGate(entry);

  const target = resolveTarget();
  mkdirSync(dirname(target), { recursive: true });

  // Tulis langsung ke target (tanpa rename lintas direktori), lalu baca
  // kembali dan bandingkan BYTE demi BYTE sebelum keluar.
  const expected = Buffer.from(entry, "utf8");
  writeFileSync(target, expected);
  const actual = readFileSync(target);
  if (!actual.equals(expected)) {
    throw new Error("verifikasi baca-balik gagal: byte entry.txt berubah");
  }

  console.log(
    `wrote ${target} (${countCharacters(entry)} chars) from ${dirname(fileURLToPath(import.meta.url))}`,
  );
}

try {
  main();
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
