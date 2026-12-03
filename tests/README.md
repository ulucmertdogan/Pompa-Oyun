# Pumpz testleri

Oyunu gerçek bir tarayıcıda (Chromium) açıp oynayan otomatik testler.

```
pip install playwright && playwright install chromium
python3 tests/run_tests.py          # hepsi, tempo botu dahil (~5 dk)
python3 tests/run_tests.py --hizli  # tempo botu hariç (~1 dk)
```

Kontrol edilenler: açılış ve ilk sipariş, "Topla", hiçbir yükseltmenin üretimi düşürmemesi,
Gülgün Hanım'ın hedefleri ve bölüm sahnesi, "sipariş yetişmiyor" önerisi, yedekleme ve geri yükleme,
açık/koyu temada ekran görüntüleri ve taşan yazılar, ilk ülkeye varış süresi.
Ekran görüntüleri `tests/out/` klasörüne yazılır (depoya eklenmez).
Not: Testler Chromium'da çalışır; iPhone Safari'ye özgü sorunları yakalayamaz.
