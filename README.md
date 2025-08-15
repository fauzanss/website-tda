# PT Transformasi Digital Abadi - Company Profile Website

Website company profile modern dengan konsep 3D untuk PT Transformasi Digital Abadi, perusahaan teknologi informasi yang berkomitmen untuk mendorong transformasi digital di Indonesia.

## 🚀 Fitur Utama

- **Design 3D Modern**: Menggunakan efek 3D, animasi, dan transisi yang smooth
- **Responsive Design**: Optimal di semua perangkat (desktop, tablet, mobile)
- **Interactive Elements**: Hover effects, parallax scrolling, dan animasi scroll
- **Bootstrap 5**: Framework CSS modern untuk layout yang konsisten
- **Custom Color Palette**: Menggunakan palet warna yang telah ditentukan
- **Performance Optimized**: Optimasi untuk loading cepat dan smooth animations
- **Multi Language Support**: Dukungan bahasa Indonesia dan Inggris dengan auto translate
- **QR Code Integration**: QR code untuk akses cepat ke website

## 🎨 Palet Warna

Website menggunakan palet warna yang telah ditentukan:

```css
--bamboo: #dc6b04; /* Orange - Primary accent */
--black-rock: #040437; /* Dark blue */
--ebony: #040410; /* Very dark blue */
--east-bay: #4c4e7b; /* Medium blue */
--copper: #bc743c; /* Brown-orange */
--pickled-bluewood: #343c5e; /* Dark blue-gray */
--port-gore: #232557; /* Navy blue */
--ebony-clay: #242745; /* Dark blue-gray */
--fiord: #3c3c64; /* Medium blue-gray */
--port-gore-dark: #1c2440; /* Very dark blue */
```

## 📁 Struktur File

```
website-tda/
├── index.html              # File HTML utama
├── css/
│   └── style.css          # File CSS custom dengan efek 3D
├── js/
│   └── script.js          # File JavaScript untuk interaktivitas
├── README.md              # Dokumentasi ini
├── company-profile-ID.txt # Konten asli company profile
├── color_palette_suggestions.md # Referensi palet warna
└── package.json           # Dependencies (jika diperlukan)
```

## 🏗️ Teknologi yang Digunakan

- **HTML5**: Struktur semantic dan modern
- **CSS3**:
  - CSS Variables untuk palet warna
  - Flexbox dan Grid untuk layout
  - CSS Animations dan Transitions
  - 3D Transforms (perspective, rotateX, rotateY)
  - Backdrop-filter untuk glassmorphism effect
- **JavaScript (ES6+)**:
  - Intersection Observer API untuk scroll animations
  - Event listeners untuk interaktivitas
  - Performance optimization dengan throttling
- **Bootstrap 5**: Framework CSS untuk responsive design
- **Font Awesome**: Icons
- **Google Fonts**: Poppins font family

## 🎯 Sections Website

### 1. **Hero Section**

- Judul utama dengan gradient text
- Informasi perusahaan (tahun berdiri, nomor SKT)
- Animasi 3D card yang berputar
- Background dengan floating cubes

### 2. **About Section (Visi & Misi)**

- Visi perusahaan dengan card 3D
- Grid misi dengan 4 poin utama
- Hover effects dan animasi

### 3. **Services Section**

- 5 layanan utama dengan icons
- 3D card effects dengan mouse interaction
- Responsive grid layout

### 4. **Process Section**

- Timeline proses kerja (6 langkah)
- Animated step numbers
- Alternating layout

### 5. **Partners Section**

- Informasi mitra kerjasama
- Network solutions partner
- Technology partnerships

### 6. **Contact Section**

- Informasi kontak lengkap
- Links ke WhatsApp, email, website
- Alamat kantor pusat
- QR Code untuk akses cepat ke website

## 🎨 Efek 3D dan Animasi

### 3D Effects

- **Perspective Cards**: Cards dengan efek 3D perspective
- **Mouse Interaction**: Cards berputar mengikuti mouse movement
- **Floating Animation**: Elemen yang bergerak naik-turun
- **Parallax Scrolling**: Background elements bergerak dengan kecepatan berbeda

### Animations

- **Scroll-triggered**: Animasi muncul saat scroll
- **Loading Animations**: Staggered loading untuk elements
- **Hover Effects**: Transform dan shadow effects
- **Ripple Effects**: Button click animations
- **Counter Animation**: Angka statistik yang beranimasi

### Multi Language Features

- **Language Switcher**: Dropdown untuk memilih bahasa (ID/EN)
- **Auto Translate**: Terjemahan otomatis untuk semua konten
- **Local Storage**: Menyimpan preferensi bahasa pengguna
- **Dynamic Content**: Update konten secara real-time saat ganti bahasa

## 📱 Responsive Design

Website fully responsive dengan breakpoints:

- **Desktop**: > 992px
- **Tablet**: 768px - 991px
- **Mobile**: < 767px

### Mobile Optimizations

- Simplified navigation
- Adjusted font sizes
- Optimized card layouts
- Touch-friendly interactions

## 🚀 Cara Menjalankan

1. **Clone atau download** repository ini
2. **Buka file** `index.html` di browser
3. **Atau gunakan local server**:

   ```bash
   # Menggunakan Python
   python -m http.server 8000

   # Menggunakan Node.js
   npx serve .

   # Menggunakan PHP
   php -S localhost:8000
   ```

## 🔧 Customization

### Mengubah Warna

Edit variabel CSS di `css/style.css`:

```css
:root {
	--bamboo: #dc6b04; /* Ganti dengan warna yang diinginkan */
	/* ... warna lainnya */
}
```

### Menambah Section

1. Tambahkan HTML section di `index.html`
2. Tambahkan CSS styling di `css/style.css`
3. Tambahkan JavaScript interactions di `js/script.js`

### Mengubah Konten

- Edit teks langsung di `index.html`
- Update informasi kontak sesuai kebutuhan
- Ganti images dan icons sesuai brand guidelines

## 📊 Performance Features

- **Lazy Loading**: Animasi hanya trigger saat visible
- **Throttled Events**: Scroll events di-throttle untuk performance
- **Optimized Animations**: Menggunakan transform dan opacity
- **Minimal Dependencies**: Hanya Bootstrap dan Font Awesome external

## 🌐 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 📞 Kontak

**PT Transformasi Digital Abadi**

- WhatsApp: +62 812-8458-2835
- Email: realdi_saputra@transdgital.id
- Website: https://transdgital.id
- Alamat: Ruko Acropolis Blok C9 No 10, Legenda Wisata Nagrak, Gunung Putri, Bogor, Jawa Barat

## 📄 License

© 2025 PT Transformasi Digital Abadi. All rights reserved.

---

**Dibuat dengan ❤️ menggunakan teknologi modern untuk memberikan pengalaman digital yang terbaik.**
