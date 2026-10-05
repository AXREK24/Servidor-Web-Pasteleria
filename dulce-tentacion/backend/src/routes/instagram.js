/**
 * /api/instagram
 * ─────────────────────────────────────────────────────────────
 * GET  /       · devuelve posts cacheados desde la BD
 * POST /sync   · pide a Instagram Graph API y actualiza cache
 *
 * Instagram Basic Display API:
 *   https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,permalink,timestamp&access_token=...
 */

import { Router } from "express";
import { prisma } from "../services/prisma.js";

const router = Router();

router.get("/", async (req, res, next) => {
  try {
    const { limit = 12 } = req.query;
    const posts = await prisma.instagramPost.findMany({
      orderBy: { timestamp: "desc" },
      take: Number(limit),
    });
    res.json({ posts, count: posts.length });
  } catch (err) {
    next(err);
  }
});

router.post("/sync", async (req, res, next) => {
  try {
    const token = process.env.INSTAGRAM_ACCESS_TOKEN;
    if (!token) {
      return res.status(503).json({ error: "Instagram no configurado" });
    }

    const url = `https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,permalink,timestamp&access_token=${token}&limit=20`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Instagram API error: ${response.status}`);
    }

    const { data = [] } = await response.json();

    const synced = await Promise.all(
      data.map(post =>
        prisma.instagramPost.upsert({
          where: { id: post.id },
          update: {
            mediaUrl:  post.media_url,
            caption:   post.caption || null,
            permalink: post.permalink,
            mediaType: post.media_type,
            timestamp: new Date(post.timestamp),
          },
          create: {
            id:        post.id,
            mediaUrl:  post.media_url,
            caption:   post.caption || null,
            permalink: post.permalink,
            mediaType: post.media_type,
            timestamp: new Date(post.timestamp),
          },
        })
      )
    );

    res.json({ synced: synced.length });
  } catch (err) {
    next(err);
  }
});

export default router;
