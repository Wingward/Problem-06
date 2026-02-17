/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: false,
};

// --- KRİTİK YAMA (GÜNCELLENDİ) ---
// Sorun: Debugger, localStorage'ı bir "String" (dosya yolu) olarak tanımlıyor.
// Çözüm: Sadece "undefined" kontrolü yetmez. Eğer "getItem" diye bir fonksiyonu yoksa da ezeceğiz.

const sahteStorage = {
    getItem: () => null,
    setItem: () => { },
    removeItem: () => { },
    clear: () => { },
    key: () => null,
    length: 0,
};

// Eğer global alanda tanımlıysa bile, fonksiyon değilse üzerine yaz.
if (typeof global !== 'undefined') {
    if (
        !global.localStorage ||
        typeof global.localStorage.getItem !== 'function'
    ) {
        global.localStorage = sahteStorage;
    }
}
// ---------------------------------

export default nextConfig;