import { combineReducers } from "redux";
import someReducer from "./someReducer";

const rootReducer = combineReducers({
  posts: someReducer, // now state.posts will exist
});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;
