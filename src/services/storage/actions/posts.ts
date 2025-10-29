import axios from "axios";

export const FETCH_POSTS_REQUEST = "FETCH_POSTS_REQUEST";
export const FETCH_POSTS_SUCCESS = "FETCH_POSTS_SUCCESS";
export const FETCH_POSTS_FAILURE = "FETCH_POSTS_FAILURE";

// ✅ Use your machine’s local IP address so your phone can access it via Expo
// Make sure this IP matches the one shown when you run `ipconfig` or `ifconfig`
const WORDPRESS_API_URL = "http://192.168.137.1:8000/wp-json/wp/v2/posts?_embed";


export const fetchPosts = () => async (dispatch: any) => {
  dispatch({ type: FETCH_POSTS_REQUEST });

  try {
    // ✅ If your WP site is public (no login needed), remove the token
    // const token = "YOUR_JWT_TOKEN_HERE";

    // ✅ If you don’t need authentication yet, no headers are required:
    const response = await axios.get(WORDPRESS_API_URL, {
      headers: {
        Accept: "application/json",
      },
    });

    // ✅ Dispatch the fetched posts to Redux
    dispatch({
      type: FETCH_POSTS_SUCCESS,
      payload: response.data,
    });
  } catch (error: any) {
    console.error("❌ Error fetching posts:", error.message);
    dispatch({
      type: FETCH_POSTS_FAILURE,
      payload: error.message || "Error fetching posts",
    });
  }
};
