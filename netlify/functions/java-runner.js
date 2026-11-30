// Netlify Function: proxy requests to Piston so browser code never calls the runner directly.
// Configure PISTON_API_URL only if you use a different compatible Piston endpoint.
exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers: { Allow: 'POST' }, body: JSON.stringify({ message: 'Method not allowed' }) };
  }
  try {
    const payload = JSON.parse(event.body || '{}');
    const code = payload.files?.[0]?.content;
    if (payload.language !== 'java' || typeof code !== 'string' || !code.trim()) {
      return { statusCode: 400, body: JSON.stringify({ message: 'Yêu cầu Java hoặc mã nguồn không hợp lệ.' }) };
    }
    if (code.length > 30000 || String(payload.stdin || '').length > 10000) {
      return { statusCode: 413, body: JSON.stringify({ message: 'Mã nguồn hoặc dữ liệu đầu vào vượt giới hạn cho phép.' }) };
    }
    const endpoint = process.env.PISTON_API_URL || 'https://emkc.org/api/v2/piston/execute';
    const headers = { 'Content-Type': 'application/json' };
    if (process.env.PISTON_API_KEY) headers.Authorization = process.env.PISTON_API_KEY;
    const upstream = await fetch(endpoint, {
      method: 'POST', headers,
      body: JSON.stringify({
        language: 'java', version: '*',
        files: [{ name: 'Main.java', content: code }],
        stdin: String(payload.stdin || ''),
        compile_timeout: 10000, run_timeout: 5000, compile_memory_limit: -1, run_memory_limit: 128000000
      }),
      signal: AbortSignal.timeout(20000)
    });
    const raw = await upstream.text();
    if (!upstream.ok) {
      return { statusCode: upstream.status, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: `Java Runner trả về HTTP ${upstream.status}.`, detail: raw.slice(0, 1500) }) };
    }
    return { statusCode: 200, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }, body: raw };
  } catch (error) {
    const statusCode = error.name === 'TimeoutError' ? 504 : 500;
    return { statusCode, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: statusCode === 504 ? 'Chạy Java quá thời gian cho phép.' : 'Không thể kết nối dịch vụ chạy Java.', detail: error.message }) };
  }
};
