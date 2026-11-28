/**
 * Sincronización con Instagram.
 * ─────────────────────────────────────────────────────────────
 * Usa la Instagram API con inicio de sesión de Instagram (cuenta
 * profesional). La antigua "Basic Display API" dejó de funcionar en
 * diciembre de 2024. El token se genera en developers.facebook.com
 * y se guarda en INSTAGRAM_ACCESS_TOKEN.
 */

import { prisma } from "./prisma.js";
import { HttpError } from "../lib/http.js";

export async function syncInstagram() {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) throw new HttpError(503, "Instagram no está configurado (INSTAGRAM_ACCESS_TOKEN)");

  const url = new URL("https://graph.instagram.com/me/media");
  url.searchParams.set("fields", "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp,like_count");
  url.searchParams.set("limit", "20");
  url.searchParams.set("access_token", token);

  const response = await fetch(url, { signal: AbortSignal.timeout(10_000) });
  if (!response.ok) throw new HttpError(502, `Instagram respondió ${response.status}`);
  const { data = [] } = await response.json();

  const posts = data.filter(p => p.media_type !== "VIDEO" || p.thumbnail_url);
  await prisma.$transaction(posts.map(post => {
    const fields = {
      mediaUrl:   post.media_type === "VIDEO" ? post.thumbnail_url : post.media_url,
      caption:    post.caption?.slice(0, 500) ?? null,
      permalink:  post.permalink,
      mediaType:  post.media_type,
      likesCount: post.like_count ?? 0,
      timestamp:  new Date(post.timestamp),
    };
    return prisma.instagramPost.upsert({ where: { id: post.id }, update: fields, create: { id: post.id, ...fields } });
  }));
  return { synced: posts.length };
}
