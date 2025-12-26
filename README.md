# Eğitim Platformu - Demo Projesi

Next.js App Router kullanılarak geliştirilmiş, üç modülden oluşan demo eğitim platformu.

## Özellikler

### 1. Kullanıcı Yönetimi
- 3 rol: Kullanıcı (user), Eğitmen (instructor), Admin
- Basit login/logout sistemi
- Cookie tabanlı session yönetimi

### 2. Eğitim Satın Alma ve Ödeme
- Eğitim listesi görüntüleme
- Ödeme ekranı simülasyonu (kredi kartı formu)
- Mock ödeme işleme
- Satın alınan eğitimler listesi

### 3. Canlı Ders Eşleştirme
- Kullanıcılar canlı ders talebi oluşturabilir
- Sistem otomatik olarak eğitmen atar
- Eğitmenler bildirim sistemi ile yeni talepleri görür
- Talep takip sistemi

### 4. Admin Yönetim Paneli
- Kullanıcı listesi ve yönetimi
- Eğitim listesi ve yönetimi
- Eğitmen listesi ve istatistikleri
- Satın alınmış eğitimler listesi

## Teknolojiler

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Repository Pattern**
- **Service Layer Architecture**

## Kurulum

### Gereksinimler
- Node.js 18+ 
- Yarn veya npm

### Adımlar

1. Bağımlılıkları yükleyin:
```bash
yarn install
# veya
npm install
```

2. Geliştirme sunucusunu başlatın:
```bash
yarn dev
# veya
npm run dev
```

3. Tarayıcıda açın:
```
http://localhost:3000
```

## Test Hesapları

### Kullanıcı
- **E-posta**: `user@example.com`
- **Şifre**: `password123`

### Eğitmen
- **E-posta**: `instructor@example.com`
- **Şifre**: `password123`

### Admin
- **E-posta**: `admin@example.com`
- **Şifre**: `password123`

## Proje Yapısı

```
src/
├── app/                    # Next.js App Router sayfaları
│   ├── api/               # API endpoint'leri
│   ├── admin/              # Admin yönetim paneli
│   ├── login/              # Giriş sayfası
│   ├── my-courses/         # Satın alınan eğitimler
│   └── live-lesson/        # Canlı ders talepleri
├── components/              # React bileşenleri
├── lib/
│   ├── repositories/       # Repository pattern implementasyonları
│   ├── services/           # Business logic servisleri
│   ├── types/              # TypeScript type tanımları
│   ├── store/              # In-memory veri saklama
│   └── auth.ts             # Authentication yardımcıları
```

## Önemli Notlar

- Bu bir **demo projesidir**. Gerçek ödeme işlemi yapılmamaktadır.
- Veriler **in-memory** olarak saklanmaktadır (sayfa yenilendiğinde sıfırlanır).
- Production ortamı için veritabanı entegrasyonu gereklidir.
- Detaylı mimari bilgiler için `ARCHITECTURE.md` dosyasına bakınız.

## Komutlar

```bash
# Geliştirme sunucusu
yarn dev

# Production build
yarn build

# Production sunucusu
yarn start

# Lint kontrolü
yarn lint
```

## Lisans

Bu proje demo amaçlıdır.
