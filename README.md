# Personal Productivity Dashboard - Todo & Life Tracker

Sebuah aplikasi dasbor produktivitas pribadi berbasis web yang dirancang untuk membantu pengguna mengelola waktu dan tugas harian secara efisien. Proyek ini dibangun untuk memenuhi kriteria penugasan CodingCamp.

## 🌟 Fitur Utama
*   **Greeting & Personalized Name:** Menyapa pengguna secara dinamis sesuai waktu (Pagi/Siang/Sore/Malam) dan menyimpan nama pengguna.
*   **Focus Timer (Pomodoro):** Penghitung waktu mundur untuk membantu fokus bekerja dengan opsi jeda dan atur ulang.
*   **To-Do List:** Manajemen tugas harian lengkap dengan fitur menambah, menandai selesai, dan menghapus tugas.
*   **Local Storage Integration:** Semua data nama pengguna dan daftar tugas tersimpan dengan aman di browser, sehingga tidak hilang saat halaman dimuat ulang (*refresh*).[cite: 1]

## 🛠️ Batasan Teknis (Technical Constraints)
Sesuai dengan spesifikasi tugas yang diberikan, proyek ini patuh pada aturan berikut:[cite: 1]
1.  **TC-1 (Vanilla Tech Stack):** Hanya menggunakan HTML5 murni, CSS3 untuk gaya visual, dan Vanilla JavaScript standar tanpa bantuan framework (seperti React, Vue, atau Tailwind CSS).[cite: 1]
2.  **TC-2 (Web Storage API):** Menggunakan `localStorage` bawaan browser untuk menyimpan status aplikasi secara persisten tanpa database eksternal.[cite: 1]
3.  **Folder Rules:** Struktur file dipisahkan dengan rapi ke dalam folder masing-masing (`css/style.css` dan `js/script.js`).[cite: 1]

## 📂 Struktur Proyek
```text
├── css/
│   └── style.css      # Semua styling dan visual dasbor
├── js/
│   └── script.js      # Logika aplikasi, timer, dan Local Storage
├── .kiro/             # Folder pelacak progres otomatis dari Kiro Extension (JANGAN DIHAPUS)[cite: 1]
├── index.html         # Struktur utama halaman web
└── README.md          # Dokumentasi proyek