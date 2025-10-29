import { AnyAction } from "redux";

const initialState = {
  posts: [] as any[], // store posts from WordPress
  loading: false,
  error: null as string | null,
};

const someReducer = (state = initialState, action: AnyAction) => {
  switch (action.type) {
    case "FETCH_POSTS_REQUEST":
      return { ...state, loading: true, error: null };
    case "FETCH_POSTS_SUCCESS":
      return { ...state, loading: false, posts: action.payload };
    case "FETCH_POSTS_FAILURE":
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};

export default someReducer;
