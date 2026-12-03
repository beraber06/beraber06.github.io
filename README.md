# beraber06.github.io

Bu depo üç iş görür:

- `.well-known/assetlinks.json`: Yanlış Defterim Android paketinin (APK) siteyle eşleştiğini doğrular; böylece uygulama adres çubuğu olmadan tam ekran açılır. APK yeniden derlenirse buradaki imza (SHA-256) güncellenmelidir.
- `index.html`: kök adresi https://beraber06.github.io/yanlis-defterim/ adresine yönlendirir.
- `bilsem/`: BİLSEM 2. Sınıf Hazırlık uygulaması, https://beraber06.github.io/bilsem/ adresinde. Tablete uygulama olarak yüklenebilir ve internetsiz çalışır. `sw.js` yalnızca adı `bilsem-` ile başlayan önbellekleri kullanır; Yanlış Defterim'in önbelleğine dokunmaz.

Uygulamanın kendisi: https://github.com/beraber06/yanlis-defterim
