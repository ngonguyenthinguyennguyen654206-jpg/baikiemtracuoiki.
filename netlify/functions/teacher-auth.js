// Basic teacher-password verification for the coursework demo.
// Set TEACHER_PASSWORD in Netlify Environment Variables; never commit the password.
exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers: { Allow: 'POST' }, body: JSON.stringify({ ok: false, message: 'Method not allowed' }) };
  }
  const expected = process.env.TEACHER_PASSWORD;
  if (!expected) {
    return { statusCode: 503, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ok: false, message: 'Chưa cấu hình TEACHER_PASSWORD trong Netlify.' }) };
  }
  try {
    const { password } = JSON.parse(event.body || '{}');
    const supplied = typeof password === 'string' ? password : '';
    const suppliedBytes = Buffer.from(supplied, 'utf8');
    const expectedBytes = Buffer.from(expected, 'utf8');
    if (suppliedBytes.length !== expectedBytes.length || !require('crypto').timingSafeEqual(suppliedBytes, expectedBytes)) {
      return { statusCode: 401, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ok: false, message: 'Mật khẩu giáo viên không chính xác.' }) };
    }
    return { statusCode: 200, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }, body: JSON.stringify({ ok: true }) };
  } catch (_) {
    return { statusCode: 400, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ok: false, message: 'Dữ liệu xác thực không hợp lệ.' }) };
  }
};
