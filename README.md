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
| `config.js` | ডাটাবেজের লিংক |

## ডাটাবেজ (Google Drive + Apps Script)

1. [script.google.com](https://script.google.com) → **New project**। আগের লেখা মুছে `apps-script-Code.txt`-এর পুরো কোড বসান।
2. কোডের `ADMIN_PASSWORD` ঘরে নিজের পাসওয়ার্ড দিন, **Save** করুন, `setup` বেছে **Run** চাপুন ও অনুমতি দিন।
3. **Deploy → New deployment → Web app**। *Execute as*: **Me**, *Who has access*: **Anyone**।
4. পাওয়া `/exec` লিংকটি `config.js`-এ বসান।

পাসওয়ার্ডসহ Apps Script কোড এই রিপোজিটরিতে রাখবেন না। কোড বদলালে **Deploy → Manage deployments → Edit → New version** দিন, তাহলে লিংক একই থাকবে।

`config.js` ফাঁকা থাকলে তথ্য শুধু ওই ডিভাইসে থাকে।

## ফাইল বদলালে

একই নামের ফাইল আবার আপলোড করলেই সাইট হালনাগাদ হবে। ইনস্টল করা অ্যাপের আইকন বদলাতে অ্যাপটি মুছে আবার ইনস্টল করতে হতে পারে।
