const http = require('http');
const data = JSON.stringify({
  name: 'Test User',
  email: 'testuser+ai@example.com',
  password: 'Password123!',
  role: 'user',
  phone: '1234567890',
  district: 'Chennai',
  location: 'T Nagar',
});

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/auth/register',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(data),
  },
};

const req = http.request(options, (res) => {
  let body = '';
  res.on('data', (chunk) => { body += chunk; });
  res.on('end', () => {
    console.log('status', res.statusCode);
    console.log('body', body);
  });
});

req.on('error', (err) => {
  console.error('error', err.message);
});
req.write(data);
req.end();
