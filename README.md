# বাবুস সালাম বালিকা মাদরাসা

মাদরাসার ওয়েবসাইট ও অ্যাপ (PWA)।

## GitHub Pages-এ প্রকাশ

1. [github.com](https://github.com)-এ লগইন করে **New repository** চাপুন। একটি নাম দিন (যেমন `babus-salam`), **Public** রাখুন, তারপর **Create repository**।
2. **uploading an existing file** লিংকে (অথবা **Add file → Upload files**) গিয়ে এই ফোল্ডারের **সব ফাইল** আপলোড করুন, তারপর **Commit changes**। ZIP ফাইলটি নয়, ZIP খুলে ভেতরের ফাইলগুলো দিন।
3. **Settings → Pages** খুলুন। **Source**: *Deploy from a branch*, **Branch**: `main` এবং `/ (root)`, তারপর **Save**।
4. কয়েক মিনিট পর সাইটের ঠিকানা হবে: `https://আপনার-ইউজারনেম.github.io/babus-salam/`

## মোবাইলে অ্যাপ হিসেবে ইনস্টল

- **Android (Chrome):** সাইট খুলুন → ⋮ মেনু → **Install app** অথবা **Add to Home screen**
- **iPhone (Safari):** Share বাটন → **Add to Home Screen**

## ফাইলগুলো

| ফাইল | কাজ |
|---|---|
| `index.html` | পুরো ওয়েবসাইট |
| `logo.jpg`, `director.jpg` | লোগো ও পরিচালকের ছবি |
| `icon-*.png`, `apple-touch-icon.png`, `favicon.*` | অ্যাপ ও ব্রাউজারের আইকন |
| `manifest.webmanifest`, `sw.js` | অ্যাপ হিসেবে ইনস্টল ও অফলাইনে খোলা |
| `result-security.sql` | পরে ডাটাবেজ যুক্ত করার সময় লাগবে |

## ডাটাবেজ (এখনো যুক্ত হয়নি)

- অ্যাডমিন প্যানেলে যোগ করা তথ্য (ছাত্র, ফলাফল, নোটিশ ইত্যাদি) **শুধু ওই ডিভাইসের ব্রাউজারে** থাকে। অন্য কেউ দেখতে পাবে না।
- ব্রাউজারের ডেটা মুছলে বা অ্যাপের স্টোরেজ পরিষ্কার করলে তথ্য হারিয়ে যাবে।
- পরে Supabase যুক্ত করতে হলে টেবিল ও Row Level Security সেট করে `index.html`-এর `SB_URL` ও `SB_KEY` (শুধু *anon public* key) বসান, তারপর `result-security.sql` চালান। `service_role` key কখনো এখানে দেবেন না।

## ফাইল বদলালে

একই নামের ফাইল আবার আপলোড করলেই সাইট হালনাগাদ হবে। ইনস্টল করা অ্যাপের আইকন বদলাতে অ্যাপটি মুছে আবার ইনস্টল করতে হতে পারে।
