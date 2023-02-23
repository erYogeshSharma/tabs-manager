import * as actionTypes from "../actionTypes";

const initialState = {
  user: {},
};
export default function auth(state = initialState, action) {
  switch (action.type) {
    case actionTypes.AUTH:
      return { ...state, user: action.payload };
    default:
      return state;
  }
}
