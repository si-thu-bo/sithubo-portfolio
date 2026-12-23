/* ==========================================================================
   CLOUDINARY IMAGE LINKS — ပုံ link များ အစားထိုးရန် ဖိုင်တစ်ခုတည်း
   ==========================================================================

   အသုံးပြုနည်း
   1. https://console.cloudinary.com/ တွင် ပုံများကို upload လုပ်ပါ။
   2. ပုံတစ်ပုံကို နှိပ်ပြီး "Copy URL" မှ secure URL ကို ကူးယူပါ။
      ဥပမာ — https://res.cloudinary.com/<cloud-name>/image/upload/v1234567890/animal-census/1.jpg
   3. အောက်တွင် သက်ဆိုင်ရာ project ရဲ့ '' ထဲ၌ URL ကို paste လုပ်ပါ။
   4. ဖိုင်ကို save လုပ်ပြီး browser ကို refresh လုပ်ပါ။

   သတိပြုရန်
   • '' (ဗလာ) ထားခဲ့လျှင် public/assets/ ထဲက local ပုံကို အလိုအလျောက် ဆက်ပြပါမည်။
   • Cloudinary URL ထည့်လိုက်လျှင် local ပုံအစား ထို URL ကို ချက်ချင်း သုံးပါမည်။
   • URL ကို ဖျက်ပြီး '' ပြန်ထားလျှင် local preview သို့ ပြန်ရောက်ပါမည်။
   • Project key နှင့် filename key ('1.jpeg' စသည်) များကို မပြောင်းပါနှင့်။
   • Cloudinary ဘက်ရှိ folder / public ID သည် မည်သို့မဆို ဖြစ်နိုင်ပါသည်။
     URL အပြည့်အစုံ (https://...) ကိုသာ ဤဖိုင်တွင် paste လုပ်ပါ။
   • ပိုမြန်ဆန်စေရန် URL ၏ /upload/ နောက်တွင် f_auto,q_auto ထည့်နိုင်ပါသည်။
     ဥပမာ — .../image/upload/f_auto,q_auto/v1234567890/animal-census/1.jpg

   မှတ်ချက် — Cover ပုံသည် gallery ထဲက ပုံတစ်ပုံကိုပဲ သုံးထားသဖြင့်
   ထို filename အတွက် URL တစ်ခုတည်း ထည့်ရုံဖြင့် cover ရော gallery ပါ ပြောင်းလဲပါမည်။
   ========================================================================== */

const CLOUDINARY_LINKS = {
  // ── 01. Animal Census ───────────────────────────────────────────────────
  'animal-census': {
    '7.png': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798025093/7.png',   // Cover + gallery screenshot 7
    '1.jpeg': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798025085/1.jpg',  // Gallery screenshot 1
    '2.jpeg': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798025086/2.jpg',  // Gallery screenshot 2
    '3.jpeg': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798025086/3.jpg',  // Gallery screenshot 3
    '4.jpeg': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798025086/4.jpg',  // Gallery screenshot 4
    '5.jpeg': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798025086/5.jpg',  // Gallery screenshot 5
    '6.jpeg': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798025086/6.jpg',  // Gallery screenshot 6
    '8.jpeg': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798025086/7.png',  // Gallery screenshot 8
    '9.jpeg': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798025086/9.jpg'   // Gallery screenshot 9
  },

  // ── 02. Football App ────────────────────────────────────────────────────
  'football-app': {
    '1.png': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798025035/1.png',   // Cover + gallery screenshot 1
    '2.png': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798025035/2.png',   // Gallery screenshot 2
    '3.png': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798025035/3.png',   // Gallery screenshot 3
    '4.png': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798025035/4.png',   // Gallery screenshot 4
    '5.png': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798025035/5.png'    // Gallery screenshot 5
  },

  // ── 03. POS Management System ───────────────────────────────────────────
  'pos-management-system': {
    '1.jpg': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798024964/1.jpg',   // Cover + gallery screenshot 1
    '2.jpg': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798024965/2.jpg',   // Gallery screenshot 2
    '3.jpg': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798024965/3.jpg',   // Gallery screenshot 3
    '4.jpg': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798024965/4.jpg',   // Gallery screenshot 4
    '5.jpg': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798024965/5.jpg',   // Gallery screenshot 5
    '6.jpg': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798024965/6.jpg'    // Gallery screenshot 6
  },

  // ── 04. Phone Search App ────────────────────────────────────────────────
  'phone-search-app': {
    'home.jpg': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798023699/home.jpg',  // Cover + gallery screenshot 1
    '1.png': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798024893/1.png',     // Gallery screenshot 2
    '2.png': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798024895/2.png',     // Gallery screenshot 3
    '3.png': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798024895/3.png',     // Gallery screenshot 4
    '4.png': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798024895/4.png',     // Gallery screenshot 5
    '5.png': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798024895/5.png',     // Gallery screenshot 6
    '6.png': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798024895/6.png',     // Gallery screenshot 7
    '7.png': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798024895/7.png'      // Gallery screenshot 8
  },

  // ── 05. 2D ──────────────────────────────────────────────────────────────
  '2d': {
    '1.jpg': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798024347/1.jpg',   // Cover + gallery screenshot 1
    '2.jpg': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798024347/2.jpg',   // Gallery screenshot 2
    '3.jpg': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798024347/3.jpg',   // Gallery screenshot 3
    '4.jpg': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798024347/4.jpg',   // Gallery screenshot 4
    '5.jpg': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798024347/5.jpg',   // Gallery screenshot 5
    '6.jpg': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798024347/6.jpg',   // Gallery screenshot 6
    '7.jpg': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798024347/7.jpg',   // Gallery screenshot 7
    '8.jpg': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798024347/8.jpg',   // Gallery screenshot 8
    '9.jpg': 'https://res.cloudinary.com/aynvhoz6/image/upload/v1798024347/9.jpg'    // Gallery screenshot 9
  }
};
