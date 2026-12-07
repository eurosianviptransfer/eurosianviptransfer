# VS Code (macOS) GitHub Copilot / Cursor Chat Agent için Next.js 16 Proje Refactoring ve CMS Entegrasyon Rehberi

Bu rehber, **macOS üzerindeki VS Code / Cursor** ortamında yerleşik olarak çalışan **AI Chat Agent (Copilot Chat, Claude / Agent Mode)** yeteneklerini kullanarak mevcut Next.js projenizi Next.js 16 standartlarına taşımak, Admin Dashboard ve CMS entegrasyonu sağlamak için hazırlanmıştır.

---

## 📋 İçindekiler
1. [Ön Hazırlıklar ve VS Code Agent Yapılandırması](#1-ön-hazırlıklar-ve-vs-code-agent-yapılandırması)
2. [.github/copilot-instructions.md veya .cursorrules Tanımlama](#2-githubcopilot-instructionsmd-veya-cursorrules-tanımlama)
3. [Süreç Stratejisi: Agent Mode ve @-Mentions Kullanımı](#3-süreç-stratejisi-agent-mode-ve--mentions-kullanımı)
4. [Faz 1: Proje Analizi ve Bağımlılık Taraması](#faz-1-proje-analizi-ve-bağımlılık-taraması)
5. [Faz 2: Next.js 16 ve App Router Dönüşümü](#faz-2-nextjs-16-ve-app-router-dönüşümü)
6. [Faz 3: Admin Dashboard ve CMS (Payload / Sanity / Strapi) Entegrasyonu](#faz-3-admin-dashboard-ve-cms-payload--sanity--strapi-entegrasyonu)
7. [Faz 4: VS Code Terminal Entegrasyonu ile Otomatik Test ve Düzeltme](#faz-4-vs-code-terminal-entegrasyonu-ile-otomatik-test-ve-düzeltme)
8. [Chat Agent İçin Hazır İstem (Prompt) Kütüphanesi](#chat-agent-için-hazır-istem-prompt-kütüphanesi)

---

## 1. Ön Hazırlıklar ve VS Code Agent Yapılandırması

VS Code on Mac ortamında Chat Agent kullanırken en iyi verimi almak için aşağıdaki adımları izleyin:

1. **Terminal Hazırlığı (`Cmd + ~`):**
   ```bash
   # Proje klasörüne gidin ve temiz bir git dalı açın
   git status
   git checkout -b feature/vscode-agent-next16-transformation
   ```

2. **Kısayollar:**
   * `Cmd + Option + I` veya `Cmd + Shift + I`: VS Code Chat / Agent Paneli.
   * `Cmd + I`: Doğrudan düzenleyici (Editor) içi Inline Chat.

3. **Context (Bağlam) Ekleme:**
   * Chat Agent'a komut verirken sol alttaki **`+` (Add Context)** butonunu kullanın veya istemlerinizde `@workspace`, `#file`, `#selection` etiketlerini ekleyin.

---

## 2. .github/copilot-instructions.md veya .cursorrules Tanımlama

Chat Agent'ın projenize özgü kuralları öğrenmesi için proje kök dizinine aşağıdaki dosyayı ekleyin:

**Dosya:** `.github/copilot-instructions.md` *(veya Cursor kullanıyorsanız `.cursorrules`)*

```markdown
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
```

---

## 3. Süreç Stratejisi: Agent Mode ve @-Mentions Kullanımı

VS Code Chat Agent ile çalışırken karmaşık görevleri tek seferde vermek yerine **aşamalı ve bağlam odaklı** yönetmelisiniz:

* **`@workspace` kullanımı:** Tüm projeyi tarayarak bağımlılıkları ve mimari sorunları bulmasını sağlar.
* **`@terminal` kullanımı:** Terminaldeki hata çıktılarını okuyup otomatik kod düzeltmesi yaptırmak için kullanılır.
* **Agent Mode (Auto-apply / Edit Mode):** Chat Agent'ın doğrudan dosyalar üzerinde değişiklik yapmasına ve yeni dosyalar oluşturmasına izin verin.

---

## Faz 1: Proje Analizi ve Bağımlılık Taraması

**Hedef:** Projenin mevcut durumunu inceleyip Next.js 16 çakışmalarını tespit etmek.

### Chat Agent Prompt'u:

> `@workspace Mevcut package.json ve tsconfig.json dosyalarını incele. Next.js 16 ve React 19 ile breaking change oluşturabilecek paketleri listele. Bu paketleri güncellemek için çalıştırmam gereken npm/pnpm komutlarını hazırla.`

---

## Faz 2: Next.js 16 ve App Router Dönüşümü

**Hedef:** Tüm rotaları ve bileşenleri Next.js 16 async standartlarına taşımak.

### Step-by-Step Prompt'lar:

#### 1. Rotaların ve Async Params Dönüşümü:
> `@workspace app/ dizinindeki tüm layout.tsx, page.tsx ve route.ts dosyalarını tara. Senkron kullanılan params, searchParams, cookies() ve headers() çağrılarını bul. Hepsini Next.js 16 asenkron standartlarına uygun olarak refactor et ve dosyaları güncelle.`

#### 2. Client/Server Component Ayrıştırması:
> `#file:src/components dizinindeki bileşenleri tara. Gereksiz 'use client' direktifi içeren bileşenleri belirle. Event handler veya state kullanmayanları Server Component'e dönüştür.`

---

## Faz 3: Admin Dashboard ve CMS (Payload / Sanity / Strapi) Entegrasyonu

**Hedef:** Seçilen CMS yapısını ve Admin panelini VS Code Agent aracılığıyla projeye entegre etmek.

### Örnek 1: Payload CMS 3.0 Kurulumu ve Şema Oluşturma
> `@workspace Projemize Payload CMS 3.0 entegre edeceğiz. 
> 1. app/(payload)/admin altında Next.js 16 uyumlu admin panel yapısını kur.
> 2. payload.config.ts dosyasını oluştur ve PostgreSQL/MongoDB adaptörünü ekle.
> 3. Users, Posts ve Media koleksiyon şemalarını TypeScript tipleriyle tanımla.`

### Örnek 2: Shadcn UI tabanlı Admin Dashboard Tasarımı
> `@workspace app/admin dizini altında modern bir Admin Dashboard oluştur.
> 1. Sidebar navigation, Header ve User profile alanı içeren bir layout.tsx yaz.
> 2. Dashboard anasayfası (page.tsx) için özet metrik kartları (Stats Cards) ve veri tabloları (Data Table) bileşenleri ekle.
> 3. Tailwind CSS ve lucide-react ikonlarını kullan, tamamen responsive ve dark mode uyumlu yap.`

---

## Faz 4: VS Code Terminal Entegrasyonu ile Otomatik Test ve Düzeltme

VS Code Chat Agent, terminal komut çıktısını okuyup hataları anında düzeltebilir.

### Adım Adım İyileştirme Döngüsü:

1. **VS Code Terminalinde Çalıştırın:**
   ```bash
   npx tsc --noEmit
   ```
2. **Hata Alınırsa:**
   Terminaldeki hata metnini kopyalayın veya Chat ekranında `@terminal` kullanarak şunu yazın:
   > `@terminal Son çalıştırılan tsc komutundaki TypeScript hatalarını incele. İlgili dosyaları açarak tip hatalarını otomatik olarak düzelt.`

3. **Build Hatalarını Otomatik Düzeltme:**
   ```bash
   npm run build
   ```
   *Eğer derleme hatası verirse Chat Agent'a şu talimatı verin:*
   > `@workspace npm run build esnasında oluşan derleme hatalarını analiz et. Hatanın kaynaklandığı dosyaları tespit edip düzeltmeleri uygula.`

---

## Chat Agent İçin Hazır İstem (Prompt) Kütüphanesi

Aşağıdaki istemleri VS Code Chat ekranına (`Cmd + Option + I`) yapıştırarak doğrudan çalıştırabilirsiniz:

### 💡 1. Kapsamlı Refactoring İstem
```text
@workspace Projedeki tüm fetch çağrılarını ve veri çekme mantıklarını incele. Next.js 16 revalidation (revalidateTag, revalidatePath) ve caching stratejilerine uygun olarak güncelle.
```

### 💡 2. Type-Safe CMS API Katmanı
```text
@workspace CMS entegrasyonu için src/lib/cms.ts dosyası oluştur. Next.js Server Components içinden güvenle çağrılabilecek, caching ve revalidation destekleyen type-safe fetch wrapper fonksiyonları yaz.
```

### 💡 3. Inline Chat ile Hızlı Bileşen Dönüştürme (`Cmd + I`)
```text
Bu bileşeni Next.js 16 Server Component standartlarına dönüştür, Tailwind stilini modernize et ve TypeScript tiplerini eksiksiz ekle.
```

---

> 💡 **İpucu:** Her büyük değişikliğin ardından VS Code Source Control panelinden (`Ctrl + Shift + G`) yapılan değişiklikleri gözden geçirin ve parçalar halinde `git commit` atın.
