# FlowBoard Kanban — Akıllı Görev ve Proje Takip Panosu

**Hazırlayan:** Bilge Nur ÖZMERMER 
**Program:** Web Geliştirme; Yapay Zeka Proje Yönergesi  
**Canlı Demo (Netlify):** `https://<site-adiniz>.netlify.app` *(Yayına aldıktan sonra güncelleyin)*  
**GitHub Deposu:** `https://github.com/<kullanici-adiniz>/flowboard-kanban` *(Depo açtıktan sonra güncelleyin)*

## Proje Açıklaması
**FlowBoard Kanban**, proje ve görev süreçlerini **Planlandı**, **Devam Ediyor** ve **Tamamlandı** olmak üzere üç sütunlu modern bir Kanban akışında yönetmeyi sağlayan, **React + Vite + Tailwind CSS** tabanlı bir web uygulamasıdır. Tüm görevler tarayıcı `LocalStorage` katmanında kalıcı olarak saklanır; sayfa yenilense dahi veri kaybı yaşanmaz.

![FlowBoard Kanban Arayüz Ekran Görüntüsü](docs/ekran_goruntusu.png)

## Temel Özellikler
- **3 Sütunlu Kanban Akışı:** Görevleri tek tıkla sütunlar arasında ileri/geri taşıma (`Planlandı ↔ Devam Ediyor ↔ Tamamlandı`).
- **Görev Yönetimi (CRUD):** Başlık, açıklama, kategori, öncelik ve son tarih alanlarıyla yeni görev ekleme ve görev silme.
- **Canlı İstatistik Kartları:** Toplam görev sayısı, sütun dağılımı ve anlık tamamlanma yüzdesi.
- **Arama ve Çoklu Filtreleme:** Anahtar kelime, öncelik (`Yüksek/Orta/Düşük`) ve kategori bazlı anlık filtreleme.
- **Kalıcı Depolama (`LocalStorage`):** Özel `useLocalStorage` React kancası ile otomatik kayıt ve tek tıkla demo verisine sıfırlama.

## Kullanılan Teknolojiler
- **Çatı ve Derleyici:** React 18, Vite 5
- **Stil ve İkonlar:** Tailwind CSS 3, Lucide React
- **Veri Katmanı:** Browser `LocalStorage` API (Custom Hook)
- **Yayınlama ve Sürüm Kontrolü:** Git, GitHub, Netlify (`netlify.toml` hazır yapılandırma)
- **Yapay Zeka Asistanı:** Gemini & VS Code AI Yardımı

## Kurulum ve Yerel Çalıştırma
```bash
# 1. Depoyu klonlayın
git clone https://github.com/<kullanici-adiniz>/flowboard-kanban.git
cd flowboard-kanban

# 2. Bağımlılıkları yükleyin
npm install

# 3. Geliştirme sunucusunu başlatın
npm run dev

# 4. Canlı yayın (production) derlemesi alın
npm run build
```

## Yapay Zeka Hangi Aşamalarda Nasıl Kullanıldı?
| Aşama | Kullanılan Yapay Zeka Desteği | Doğrulama / Kontrol |
| :--- | :--- | :--- |
| **1. Planlama ve Veri Modeli** | 3 sütunlu Kanban ekran akışı, bileşen hiyerarşisi ve JSON görev şeması (`id`, `title`, `category`, `priority`, `status`, `dueDate`) tasarlandı. | Veri alanları ve durum geçiş kuralları gözden geçirildi. |
| **2. Bileşen Üretimi** | `Header`, `StatsBar`, `KanbanColumn`, `TaskCard`, `TaskFormModal` bileşenleri ve `useLocalStorage` kancası modüler olarak oluşturuldu. | Props akışı, durum güncellemeleri ve filtreleme mantığı kontrol edildi. |
| **3. Stil ve Duyarlılık (UI/UX)** | Tailwind CSS ile yüksek kontrastlı antrasit-kobalt-kehribar tema ve mobil/masaüstü grid yapısı uygulandı. | Kart hizalamaları, rozet renkleri ve dar ekran davranışı doğrulandı. |
| **4. Hata Ayıklama ve Yayın** | `LocalStorage` JSON `try/catch` koruması ve Netlify SPA yönlendirmesi (`netlify.toml`) eklendi. | `npm run build` ve canlı yayın yapılandırması doğrulandı. |
| **5. Dokümantasyon** | `README.md`, kurulum adımları ve teknik proje raporu taslakları yapılandırıldı. | Tüm yönerge teslim maddeleriyle birebir eşleştirildi. |
