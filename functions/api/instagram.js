// Cloudflare Pages Function: se publica en /api/instagram.
// Hace de intermediario con la API de Meta para que el token nunca llegue al navegador.
export async function onRequest({ env }) {
  const token = env.INSTAGRAM_TOKEN
  const userId = env.INSTAGRAM_USER_ID || '17841469619972405'

  if (!token) {
    return Response.json({ error: 'Token de Instagram no configurado' }, { status: 500 })
  }

  const fields = 'id,media_url,thumbnail_url,permalink,media_type,caption'
  const url = `https://graph.facebook.com/${userId}/media?fields=${fields}&access_token=${token}`

  try {
    const response = await fetch(url)
    const data = await response.json()

    if (!response.ok) {
      return Response.json(data, { status: response.status })
    }

    return Response.json(data, {
      headers: { 'Cache-Control': 'public, max-age=300' },
    })
  } catch {
    return Response.json({ error: 'Error al conectar con Instagram' }, { status: 500 })
  }
}
