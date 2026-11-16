# Notlar API

Emirhan Sezgin

Express.js ile yazılmış, JSON dosyasında veri tutan basit bir not API'si.

## Kurulum

1. `npm install`
2. `.env.example` dosyasını kopyalayıp `.env` adıyla kaydet
3. `node server.js`

## Endpoint'ler

| GET | /api/notlar | Tüm notlar |
| GET | /api/notlar/:id | Tek not |
| POST | /api/notlar | Yeni not (baslik, icerik) |
| PUT | /api/notlar/:id | Not güncelle |
| DELETE | /api/notlar/:id | Not sil |