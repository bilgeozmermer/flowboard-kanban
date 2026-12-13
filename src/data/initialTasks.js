export const COLUMNS = [
  { id: 'planned', title: 'Planlandı', dotClass: 'bg-slate-500', borderClass: 'border-slate-400' },
  { id: 'in_progress', title: 'Devam Ediyor', dotClass: 'bg-amber-500', borderClass: 'border-amber-500' },
  { id: 'done', title: 'Tamamlandı', dotClass: 'bg-emerald-500', borderClass: 'border-emerald-500' },
]

export const CATEGORIES = ['Planlama', 'Geliştirme', 'Kalite & Test', 'Dokümantasyon']
export const PRIORITIES = ['Yüksek', 'Orta', 'Düşük']

export const INITIAL_TASKS = [
  {
    id: 'task-101',
    title: 'Mobil Arayüz ve Duyarlılık Testi',
    description: 'Tailwind CSS breakpoint sınıflarının mobil ve tablet ekranlarda taşma yapmadan çalıştığını doğrula.',
    category: 'Kalite & Test',
    priority: 'Yüksek',
    status: 'planned',
    dueDate: '2026-12-18',
  },
  {
    id: 'task-102',
    title: 'README ve AI İstem Günlüğü',
    description: 'Kullanılan teknolojileri, kurulum komutlarını ve canlı Netlify bağlantısını GitHub deposuna ekle.',
    category: 'Dokümantasyon',
    priority: 'Düşük',
    status: 'planned',
    dueDate: '2026-12-20',
  },
  {
    id: 'task-103',
    title: 'LocalStorage Kalıcı Veri Katmanı',
    description: 'useLocalStorage özel React kancası ile sayfa yenilendiğinde tüm görevlerin kaybolmadan korunması.',
    category: 'Geliştirme',
    priority: 'Yüksek',
    status: 'in_progress',
    dueDate: '2026-12-15',
  },
  {
    id: 'task-104',
    title: 'Arama ve Çoklu Filtreleme Çubuğu',
    description: 'Başlık/açıklama araması ile kategori ve öncelik filtrelerinin eş zamanlı çalışacak şekilde bağlanması.',
    category: 'Geliştirme',
    priority: 'Orta',
    status: 'in_progress',
    dueDate: '2026-12-16',
  },
  {
    id: 'task-105',
    title: 'Vite + React + Tailwind Kurulumu',
    description: 'Modern geliştirme ortamının oluşturulması, bileşen klasör yapısının ve renk paletinin tanımlanması.',
    category: 'Planlama',
    priority: 'Yüksek',
    status: 'done',
    dueDate: '2026-12-12',
  },
  {
    id: 'task-106',
    title: 'Görev Veri Modeli ve Örnek Seti',
    description: 'JSON görev şemasının (id, başlık, açıklama, kategori, öncelik, durum, tarih) doğrulanması.',
    category: 'Kalite & Test',
    priority: 'Orta',
    status: 'done',
    dueDate: '2026-12-13',
  },
]
