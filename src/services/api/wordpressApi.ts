// src/api/wordpressApi.ts

import { API_BASE_URL } from "@utils/constants";

export async function getPosts() {
  const response = await fetch(`${API_BASE_URL}/posts?_embed`);
  if (!response.ok) throw new Error("Failed to fetch posts");
  const data = await response.json();

  return data.map((post: any) => ({
    id: post.id,
    title: post.title.rendered,
    excerpt: post.excerpt.rendered,
    image:
      post._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
      "https://via.placeholder.com/600x400?text=No+Image",
    date: post.date,
    slug: post.slug,
  }));
}

export async function getPost(id: number) {
  const response = await fetch(`${API_BASE_URL}/posts/${id}?_embed`);
  if (!response.ok) throw new Error(`Failed to fetch post ${id}`);
  const post = await response.json();

  return {
    id: post.id,
    title: post.title.rendered,
    content: post.content.rendered,
    image:
      post._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
      "https://via.placeholder.com/600x400?text=No+Image",
    date: post.date,
    slug: post.slug,
  };
}
