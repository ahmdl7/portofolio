const projectData = {
    simasrim: {
        tag: "Ecosystem & API Central",
        title: "Ekosistem Digital Simasrim",
        desc: "Satu kesatuan sistem pengiriman dan pembayaran yang didukung oleh API terpusat.",
        fullStory: "Sistem ini mencakup Landing Page untuk informasi layanan, Super App (AppV2) untuk transaksi pengguna seperti tiket (kereta, Pelni, pesawat) dan PPOB (tagihan, pulsa). <br><br> Dengan menggunakan sistem <strong>API Terpusat</strong> di belakang layar, proses pengembangan fitur baru menjadi jauh lebih cepat dan sistem secara keseluruhan terasa lebih efisien karena beban data terbagi dengan baik.",
        impact: "Membantu ribuan transaksi harian berjalan lebih lancar dengan pemisahan beban sistem.",
        tech: ["Laravel", "Bootstrap", "PHP", "MySQL", "JQuery", "REST API Central"],
        images: ["img/simasrim_1.png", "img/simasrim_2.png", "img/simasrim_3.png", "img/simasrim_4.gif", "img/simasrim_5.png", "img/simasrim_api.png"]
    },
    sikemas: {
        tag: "Warehouse Management",
        title: "Sikemas Fulfillment",
        desc: "Mempermudah pemantauan stok barang dan status pengiriman secara real-time.",
        fullStory: "Aplikasi ini dirancang untuk memecahkan masalah pencatatan manual di gudang. Admin dan pengguna kini dapat melihat stok barang yang tersedia secara langsung. <br><br> Efisiensi operasional meningkat karena kesalahan input berkurang drastis, dan transparansi status pengiriman membuat koordinasi antar tim menjadi lebih mudah.",
        impact: "Mengurangi kesalahan stok manual hingga 90% dan mempercepat proses pengecekan data.",
        tech: ["Laravel", "Bootstrap", "PHP", "MySQL", "JQuery"],
        images: ["img/sikemas_1.png", "img/sikemas_2.png", "img/sikemas_3.png", "img/sikemas_4.png"]
    },
    sikanda: {
        tag: "Regional Craft CMS",
        title: "SIKANDA Sukabumi",
        desc: "Platform promosi kerajinan daerah dengan halaman admin yang sangat simpel.",
        fullStory: "SIKANDA berfokus pada digitalisasi kerajinan lokal. Tantangan utamanya adalah membuat halaman admin yang mudah digunakan oleh orang non-teknis. <br><br> Hasilnya adalah sistem manajemen konten (CMS) yang sederhana namun powerful, memungkinkan admin memperbarui foto produk dan informasi pengrajin hanya dalam hitungan detik tanpa bantuan programmer.",
        impact: "Digitalisasi ratusan produk UMKM lokal dengan pengelolaan yang mandiri oleh tim pengrajin.",
        tech: ["Laravel", "PHP", "Bootstrap", "MySQL", "CMS Design"],
        images: ["img/sikanda_1.png", "img/sikanda_2.png", "img/sikanda_3.png"]
    },
    compro: {
        tag: "Selected Corporate Platforms",
        title: "Company Profile Collection",
        desc: "Kumpulan platform web profil perusahaan yang dirancang dengan performa tinggi, struktur kode yang bersih, dan UI/UX yang modern.",
        fullStory: "Fokus utama saya dalam proyek-proyek ini adalah kecepatan akses (performa), tampilan yang responsif di HP/Tablet, serta struktur kode yang ramah SEO agar bisnis klien mudah ditemukan di Google. Beberapa di antaranya juga dilengkapi dengan halaman admin sederhana untuk memudahkan klien memperbarui informasi bisnis mereka sendiri.",
        impact: "Meningkatkan kredibilitas digital perusahaan klien di mata audiens mereka dan mempermudah proses pembaruan informasi bisnis secara mandiri.",
        tech: ["HTML", "CSS", "Bootstrap", "PHP", "Javascript"],
        images: ["img/compro_1.png", "img/compro_2.png", "img/compro_3.png", "img/compro_4.png"]
    },
    ExpeditionApi: {
        tag: "B2B Logistics & API Gateway",
        title: "Multi-Expedition API Gateway",
        desc: "Infrastruktur API logistik terpadu untuk menyatukan berbagai ekspedisi ternama ke dalam satu sistem otomatis.",
        fullStory: "Ini adalah produk API khusus yang dirancang untuk mempermudah operasional pengiriman bagi mitra bisnis (B2B). Sistem ini mengintegrasikan berbagai jasa ekspedisi besar seperti JNE, J&T, SPX, Lion Parcel, J&T Cargo, hingga SAPX ke dalam satu pintu masuk API terpusat. <br><br> Melalui integrasi satu pintu ini, pelanggan B2B tidak perlu lagi menginput data pengiriman secara manual atau membuka banyak aplikasi kurir yang berbeda. Semua proses pemesanan kurir, pengecekan tarif ongkos kirim, hingga pemantauan status resi paket dapat berjalan secara otomatis langsung di dalam sistem internal bisnis mereka sendiri.",
        impact: "Mengotomatisasi alur kerja logistik pengiriman bagi mitra B2B sehingga proses pengemasan dan pengiriman barang menjadi jauh lebih efisien serta meminimalisir kesalahan input alamat.",
        tech: ["Laravel", "PHP", "MySQL", "Authentication"],
        images: ["img/apiEks_1.png", "img/apiEks_2.png", "img/apiEks_3.png"]
    },
    ppobApi: {
        tag: "Fintech & API Integration",
        title: "Sistem Integrasi API PPOB",
        desc: "Infrastruktur API terpusat untuk memproses transaksi digital secara instan dan aman.",
        fullStory: "Proyek ini bertujuan untuk membangun jembatan yang solid antara antarmuka aplikasi dan penyedia layanan PPOB (Payment Point Online Bank). Fokus utamanya adalah memastikan setiap transaksi—mulai dari pembelian pulsa, token listrik, hingga pembayaran tagihan bulanan—dapat diproses secara real-time dengan tingkat keamanan yang tinggi.<br><br>Dengan merancang arsitektur REST API yang kokoh dan efisien, sistem ini mampu menangani lonjakan transaksi (high traffic) secara bersamaan tanpa mengorbankan kecepatan respons. Hasilnya, pengguna akhir mendapatkan pengalaman pembayaran yang mulus tanpa hambatan.",
        impact: "Meningkatkan persentase keberhasilan (success rate) transaksi digital secara drastis dan menekan waktu tunda (latency) sistem saat memproses pembayaran secara massal.",
        tech: ["Laravel", "PHP", "REST API", "MySQL", "JSON"],
        images: ["img/ppob_1.png", "img/ppob_2.png", "img/ppob_3.png"]
    },
    cekHaji: {
        tag: "Mobile Application",
        title: "Cek Porsi Haji & Fitur Islami",
        desc: "Aplikasi Android untuk memudahkan calon jemaah mengakses informasi keberangkatan dan menunjang ibadah harian.",
        fullStory: "Aplikasi ini dirancang untuk memudahkan calon jemaah haji di Indonesia dalam mengakses informasi porsi dan perkiraan tahun keberangkatan yang bersumber langsung dari data publik Kementerian Agama RI.<br><br>Dalam pengembangannya, sistem ini dirancang dengan penanganan error yang baik untuk mengedukasi pengguna apabila terjadi gangguan koneksi atau saat data Kemenag sedang tidak dipublikasikan (seperti saat musim haji berlangsung). <br><br>Selain pengecekan porsi, aplikasi ini dikembangkan menjadi asisten ibadah komprehensif yang dilengkapi dengan fitur Jadwal Sholat, Al-Qur'an, kumpulan Hadits, arah Kiblat, hingga perhitungan Zakat.",
        impact: "Memberikan ketenangan dan kemudahan akses informasi bagi calon jemaah haji, sekaligus menjadi aplikasi utilitas harian yang bermanfaat untuk umat muslim.",
        tech: ["Flutter", "Dart", "API Integration"],
        images: ["img/haji_1.jpeg", "img/haji_2.jpeg", "img/haji_3.jpeg", "img/haji_4.jpeg", "img/haji_5.jpeg", "img/haji_6.jpeg"]
    }
};

function openModal(id) {
    const data = projectData[id];
    const modalBody = document.getElementById('modalBody');


    const imagesHtml = data.images.map((image, index) => `
        <div class="rounded-3xl overflow-hidden shadow-2xl">
            <img src="${image}" alt="Preview ${index + 1}" class="w-full h-auto">
        </div>
    `).join('');
    
    modalBody.innerHTML = `
        <div class="grid md:grid-cols-2 gap-16">
            <div class="space-y-8">
                <div>
                    <span class="text-[10px] font-black uppercase tracking-[0.2em] text-clay mb-4 block">${data.tag}</span>
                    <h2 class="text-4xl md:text-5xl font-extrabold tracking-tighter leading-tight">${data.title}</h2>
                </div>
                <div class="space-y-6 opacity-70 leading-relaxed text-lg">
                    <p>${data.fullStory}</p>
                </div>
                <div class="p-8 bg-stone-100 rounded-3xl border-l-4 border-clay">
                    <h5 class="font-bold mb-2">Hasil Nyata:</h5>
                    <p class="text-sm opacity-70">${data.impact}</p>
                </div>
                <div class="flex flex-wrap gap-2 pt-4">
                    ${data.tech.map(t => `<span class="px-4 py-1.5 bg-clay/10 text-clay rounded-full text-xs font-bold">${t}</span>`).join('')}
                </div>
            </div>
            <div class="space-y-6">
                ${imagesHtml}
            </div>
        </div>
    `;

    const modal = document.getElementById('projectModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    setTimeout(() => {
        modal.classList.add('modal-active');
    }, 10);
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('projectModal');
    modal.classList.remove('modal-active');
    setTimeout(() => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }, 300);
    document.body.style.overflow = 'auto';
}
