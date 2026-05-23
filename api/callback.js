// vercel-oauth/api/callback.js
// Деплоится на Vercel — принимает Discord OAuth callback и редиректит на основной сайт

export default async function handler(req, res) {
  const { code, state } = req.query;
  
  if (!code) {
    return res.redirect(302, `${process.env.MAIN_SITE_URL}/auth/error?reason=no_code`);
  }

  // Перенаправляем code на основной PHP сайт
  const redirectUrl = `${process.env.MAIN_SITE_URL}/auth/callback.php?code=${encodeURIComponent(code)}&state=${encodeURIComponent(state || '')}`;
  return res.redirect(302, redirectUrl);
}
