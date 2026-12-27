# 3D Model Dosyaları Klasörü

Hazırladığınız 3D PVC ürün modellerini (`.glb`, `.gltf`, `.obj`, `.stl`) doğrudan bu klasöre koyabilirsiniz.

## Nasıl Bağlanır?
1. Örneğin `pencere-82.glb` dosyasını `models/` klasörüne atın.
2. `shared/products.js` dosyasını açın ve ilgili ürünün `modelFile` satırını şu şekilde güncelleyin:
   ```js
   modelFile: 'pencere-82.glb',
   ```
3. Artık hem **Ürün Kataloğu** hem de **3D Stüdyo** sitesi otomatik olarak sizin gerçek 3D modelinizi yükleyip gösterecektir.

> İpucu: **3D Stüdyo** sayfasında sağ alt/sol paneldeki **"Özel 3D Dosya Test Et"** alanına bilgisayarınızdaki `.glb` veya `.obj` dosyasını sürükleyip bırakarak kod değiştirmeden anında test edebilirsiniz.
