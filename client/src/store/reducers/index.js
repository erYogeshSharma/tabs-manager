import { combineReducers } from "redux";
import { persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import auth from "./authReducers";
import tabs from "./tabReducers";

const persistConfig = {
  key: "root",
  storage: storage,
  whitelist: ["auth"],
};

const rootReducer = combineReducers({
  auth: auth,
  tabs: tabs,
});

export default persistReducer(persistConfig, rootReducer);
