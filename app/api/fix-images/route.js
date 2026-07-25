import { NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';

export async function GET(request) {
  try {
    // Select the latest 5 posts that are in the "ไอที & แกดเจ็ต" or similar category, or just all recent posts
    const { rows } = await sql`
      SELECT id, title, image_url 
      FROM blog_posts 
      ORDER BY created_at DESC 
      LIMIT 10
    `;
    
    let updated = [];
    
    for (const post of rows) {
      // If image is the unsplash one or if we just want to update all recent non-affiliate ones.
      // We know trend posts usually don't have affiliate links, or their titles are like "เทรนด์..."
      // Let's just update all 10 recent posts to have an AI generated image based on their title!
      // This will ensure they all look relevant.
      const encodedTitle = encodeURIComponent(post.title + " photorealistic 8k highly detailed");
      const newImage = `https://image.pollinations.ai/prompt/${encodedTitle}?width=800&height=600&nologo=true`;
      
      // Update in DB
      await sql`
        UPDATE blog_posts 
        SET image_url = ${newImage}
        WHERE id = ${post.id}
      `;
      
      updated.push({ id: post.id, title: post.title, newImage });
    }
    
    return NextResponse.json({ success: true, updated });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
