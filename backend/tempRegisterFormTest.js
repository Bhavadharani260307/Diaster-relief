const http = require('http');
const { FormData } = require('node:stream/web');
const form = new FormData();
form.append('name', 'Form User');
form.append('email', `formuser+${Date.now()}@example.com`);
form.append('password', 'Password123!');
form.append('role', 'user');
form.append('phone', '1234567890');
form.append('district', 'Chennai');
form.append('location', 'T Nagar');

const request = http.request(
  {
    method: 'POST',
    host: 'localhost',
    port: 5000,
    path: '/api/auth/register',
    headers: form.getHeaders(),
  },
  (res) => {
    let body = '';
    res.on('data', (chunk) => (body += chunk));
    res.on('end', () => {
      console.log('status', res.statusCode);
      console.log('body', body);
    });
  }
);
form.pipe(request);
