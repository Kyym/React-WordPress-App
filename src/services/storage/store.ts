import { createStore, applyMiddleware, Store } from "redux";
import thunk, { ThunkDispatch } from "redux-thunk";
import rootReducer, { RootState } from "./reducers"; // ✅ correct path

export type AppStore = Store<RootState>;
export type AppDispatch = ThunkDispatch<RootState, void, any>;

const store: AppStore = createStore(rootReducer, applyMiddleware(thunk));

export default store;
