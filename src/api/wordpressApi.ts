import axios from "axios";

const WORDPRESS_API_URL = "http://192.168.137.1:8000/wp-json/wp/v2"; // your working local IP

const api = axios.create({
  baseURL: WORDPRESS_API_URL,
  timeout: 10000,
});

export async function getPosts() {
  try {
    const response = await api.get("/posts?_embed");
    console.log("✅ Posts fetched:", response.data.length); // log count
    return response.data.map((post: any) => ({
      id: post.id,
      title: post.title.rendered,
      excerpt: post.excerpt.rendered,
      image:
        post._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
        "https://via.placeholder.com/600x400?text=No+Image",
      date: post.date,
      slug: post.slug,
    }));
  } catch (error: any) {
    console.error("❌ Error fetching posts:", error.message);
    return [];
  }
}
