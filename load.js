/* Runs in the head, before anything is drawn. Hides the content written in the page
   and asks the database for the current content straight away. Search engines and
   visitors without JavaScript still get the written content. content.js shows the result. */
(() => {
  const db = window.SITE_DB, root = document.documentElement;
  if (!db || !db.url || !db.key) return;
  root.dataset.content = 'loading';
  const ask = () => fetch(`${db.url}/rest/v1/rpc/get_portfolio`, { headers: { apikey: db.key }, signal: AbortSignal.timeout(8000) })
    .then(response => { if (!response.ok) throw new Error(response.status); return response.text(); });
  /* A dropped connection gets one more try. A database that took too long does not. */
  window.siteContent = ask().catch(error => {
    if (error.name === 'TimeoutError') throw error;
    return new Promise(resolve => setTimeout(resolve, 800)).then(ask);
  });
  window.siteContent.catch(() => {}); // Handled in content.js.
  /* In case content.js itself never arrives. */
  setTimeout(() => { if (root.dataset.content === 'loading') root.dataset.content = 'missing'; }, 18000);
})();
