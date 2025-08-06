const AUTH_URL = 'http://20.244.56.144/evaluation-service/auth';
const LOG_URL = 'http://20.244.56.144/evaluation-service/logs';

const credentials = {
  email: 'your-email@college.edu',          // 🟡 Replace this
  name: 'Your Name',                         // 🟡 Replace this
  rollNo: '22ME1A04I2',                      // ✅ Your roll number
  accessCode: 'your-access-code',           // 🟡 Replace this
  clientID: 'your-client-id',               // 🟡 Replace this
  clientSecret: 'your-client-secret',       // 🟡 Replace this
};

let authToken = null;

async function getToken() {
  if (authToken) return authToken;

  try {
    const res = await fetch(AUTH_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });

    const data = await res.json();
    authToken = data.access_token;
    return authToken;
  } catch (err) {
    console.error('❌ Auth token fetch failed', err);
    return null;
  }
}

export default async function log(stack, level, pkg, message) {
  const token = await getToken();
  if (!token) return;

  const body = {
    stack: stack.toLowerCase(),
    level: level.toLowerCase(),
    package: pkg.toLowerCase(),
    message,
  };

  try {
    const res = await fetch(LOG_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });

    const data = await res.json();
    // console.log('✅ Log Created:', data.message);
  } catch (err) {
    console.error('❌ Failed to log:', err);
  }
}
