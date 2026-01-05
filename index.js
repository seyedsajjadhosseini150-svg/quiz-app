const express = require('express');
const path = require('path');

const app = express();
const port = 3000;

// معرفی پوشه public به عنوان فایل‌های سایت
app.use(express.static(path.join(__dirname, 'public')));

// صفحه اصلی
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// اجرای سرور
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
