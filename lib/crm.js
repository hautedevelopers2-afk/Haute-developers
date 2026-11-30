export async function sendLeadToCrm({ name, mobile, email, project, message }) {
  try {
    // Route file lives at app/api/blogs/leads/route.js, so the URL is /api/blogs/leads
    const res = await fetch('/api/blogs/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name, mobile, email, project, message,
        source: typeof window !== 'undefined' ? window.location.pathname : '',
      }),
    })
    return res.ok
  } catch {
    return false
  }
}