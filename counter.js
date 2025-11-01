// counter.js
// Replace API_BASE with your backend endpoint (we'll deploy backend soon)
const API_BASE = "REPLACE_WITH_API_URL_OR_TEMP"; // e.g. https://abc123.execute-api.us-east-1.amazonaws.com/Prod

async function updateCounter() {
  try {
    const resp = await fetch(`${API_BASE}/visitor`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'increment' })
    });
    const data = await resp.json();
    document.getElementById('count').textContent = data.count ?? '0';
  } catch (err) {
    console.error('counter error', err);
    document.getElementById('count').textContent = '—';
  }
}

document.addEventListener('DOMContentLoaded', updateCounter);
