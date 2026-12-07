# Next.js 16 ve React 19 Proje Kuralları

1. **Next.js 16 Async Request APIs:**
   - Sayfa ve düzenlerdeki `params` ve `searchParams` mutlaka Promise olarak ele alınmalı ve `await` edilmelidir.
   - Örnek: `const { id } = await params;`
   - `cookies()` ve `headers()` fonksiyonları async olarak çağrılmalıdır.

2. **Server ve Client Components:**
   - Varsayılan olarak tüm bileşenler Server Component (RSC) olmalıdır.
   - `use client` sadece `useState`, `useEffect` veya tarayıcı event'leri gerektiren küçük modüllere eklenmelidir.

3. **Kod Stili ve Tip Güvenliği:**
   - Tüm kodlar strict TypeScript ile yazılmalıdır. `any` kullanımı yasaktır.
   - UI bileşenlerinde Tailwind CSS ve Shadcn UI standartları kullanılmalıdır.
