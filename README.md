# موقع حجز Canvas على Cloudflare Pages

## 1) قاعدة البيانات
إذا شغّلت `supabase/schema.sql` في Supabase فهي جاهزة، وإلا ألصقه في SQL Editor وشغّله مرة واحدة.
من Supabase انسخ: عنوان المشروع (Project URL) والمفتاح السري (Secret key).

## 2) GitHub
ارفع **محتويات** هذا المجلد (مجلدات public وfunctions وsupabase) إلى مستودع **Private**، بحيث يظهر مجلد `functions` في أول المستودع.

## 3) Cloudflare
1. dash.cloudflare.com ثم Workers & Pages ثم Create ثم تبويب Pages ثم Connect to Git.
2. اختر المستودع. إعدادات البناء:
   - Framework preset: None
   - Build command: اتركه فارغًا
   - Build output directory: `public`
3. اضغط Save and Deploy.
4. بعد النشر: Settings ثم Variables and Secrets، وأضف:
   - `SUPABASE_URL` (نوع Text) = عنوان المشروع
   - `SUPABASE_SECRET_KEY` (نوع Secret) = المفتاح السري
5. أعد النشر: Deployments ثم Retry deployment.

## أمان المفتاح
المفتاح السري يُحفظ في Cloudflare فقط ولا يظهر في الصفحة. المتصفح يتصل بـ `/api/...` فقط. جدول الحجوزات مقفل عن المتصفح، والحماية من التداخل والتكرار في قاعدة البيانات نفسها.

## لإلغاء حجز
Supabase ثم Table Editor ثم bookings، واحذف الصف.
