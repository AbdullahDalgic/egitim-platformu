# Mimari Doküman

## Kullanılan Teknolojiler ve Nedenleri

### Frontend
- **Next.js 16 (App Router)**: Server-side rendering, API routes ve modern React özellikleri için. App Router ile dosya tabanlı routing ve server components desteği.
- **TypeScript**: Tip güvenliği, daha iyi IDE desteği ve hata önleme için.
- **Tailwind CSS**: Hızlı UI geliştirme ve responsive tasarım için utility-first CSS framework.

### Backend
- **Next.js API Routes**: Full-stack geliştirme için ayrı bir backend gerektirmeden API endpoint'leri oluşturma.
- **In-Memory Store**: Demo amaçlı basit veri saklama. Production'da veritabanı ile değiştirilebilir.

### Mimari Desenler
- **Repository Pattern**: Veri erişim katmanını soyutlama, test edilebilirlik ve gelecekte veritabanı değişikliği kolaylığı için.
- **Service Layer**: Business logic'i repository'lerden ayırma, tekrar kullanılabilirlik için.

## Ödeme Akışının Mantığı

1. **Kullanıcı Eylem**: Kullanıcı "Satın Al" butonuna tıklar.
2. **Ödeme Modalı**: Frontend'de ödeme formu açılır, kredi kartı bilgileri alınır.
3. **API İsteği**: `/api/courses/purchase` endpoint'ine POST isteği gönderilir.
4. **PaymentService**: 
   - Eğitimin varlığını kontrol eder
   - Kullanıcının daha önce satın alıp almadığını kontrol eder
   - Payment repository'de "pending" durumunda ödeme kaydı oluşturur
   - 500ms simülasyon gecikmesi (gerçek ödeme gateway'i ile iletişim simülasyonu)
   - Ödeme durumunu "success" olarak günceller
   - UserCourse repository'de kullanıcı-eğitim ilişkisini oluşturur
5. **Sonuç**: Kullanıcı "Satın Aldığım Eğitimler" sayfasına yönlendirilir.

**Not**: Gerçek production ortamında ödeme gateway'i (Stripe, PayTR, iyzico) webhook ile asenkron olarak ödeme durumunu bildirir. Bu demo'da senkron simülasyon yapılmaktadır.

## Eşleştirme Mantığı (Live Lesson Request)

1. **Talep Oluşturma**: Kullanıcı canlı ders talebi oluşturur (`/api/live-lesson/request`).
2. **MatchingService**: 
   - LiveLessonRequest repository'de "pending" durumunda talep oluşturur
   - Tüm kullanıcıları çeker ve "instructor" rolüne sahip ilk kullanıcıyı bulur
   - 1 saniye simülasyon gecikmesi (gerçek algoritma simülasyonu)
   - Talep kaydını güncelleyerek instructorId atar, durumu "assigned" yapar
3. **Bildirim Sistemi**: 
   - Eğitmenler header'daki bildirim ikonu ile yeni talepleri görür
   - `/api/notifications` endpoint'i eğitmene atanan talepleri döner
   - Frontend her 5 saniyede bir polling yaparak yeni bildirimleri kontrol eder

**Not**: Production'da daha gelişmiş eşleştirme algoritması (eğitmen müsaitliği, uzmanlık alanı, rating, yük dağılımı) ve gerçek bildirim sistemi (WebSocket, push notifications) kullanılabilir.

## Sistemin Gelecekte Nasıl Ölçeklenebileceği

### Veritabanı
- **Mevcut**: In-memory arrays (demo)
- **Gelecek**: PostgreSQL veya MongoDB gibi production veritabanı
- **Migration**: Repository pattern sayesinde sadece implementasyon değişir, interface aynı kalır

### Ödeme Sistemi
- **Mevcut**: Mock ödeme simülasyonu
- **Gelecek**: 
  - Stripe, PayTR, iyzico gibi gerçek ödeme gateway'leri
  - Webhook tabanlı asenkron ödeme işleme
  - Ödeme durumu queue sistemi (Redis + BullMQ)
  - Ödeme geçmişi ve fatura yönetimi

### Eşleştirme Algoritması
- **Mevcut**: İlk bulunan eğitmen
- **Gelecek**:
  - Eğitmen müsaitlik takvimi entegrasyonu
  - Uzmanlık alanına göre eşleştirme
  - Eğitmen rating ve yorum sistemi
  - Yük dağılımı algoritması (load balancing)
  - Machine learning ile optimal eşleştirme

### Bildirim Sistemi
- **Mevcut**: Polling (5 saniyede bir)
- **Gelecek**:
  - WebSocket (Socket.io) ile gerçek zamanlı bildirimler
  - Push notifications (FCM, APNS)
  - Email bildirimleri
  - SMS bildirimleri

### Ölçeklenebilirlik
- **Horizontal Scaling**: Next.js API routes stateless olduğu için load balancer arkasında birden fazla instance çalıştırılabilir
- **Caching**: Redis ile sık kullanılan veriler cache'lenebilir (eğitim listesi, kullanıcı bilgileri)
- **CDN**: Static assets ve images için CDN kullanımı
- **Database**: Read replicas ile okuma performansı artırılabilir
- **Microservices**: Büyüdükçe ödeme, eşleştirme, bildirim servisleri ayrı microservice'lere dönüştürülebilir

### Güvenlik
- **Authentication**: JWT token tabanlı authentication
- **Authorization**: Role-based access control (RBAC) genişletilebilir
- **Rate Limiting**: API endpoint'lerine rate limiting eklenebilir
- **Input Validation**: Zod veya Joi ile schema validation
- **HTTPS**: Production'da zorunlu SSL/TLS

