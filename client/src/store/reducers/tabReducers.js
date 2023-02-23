import * as actionTypes from "../actionTypes";

const initialState = {
  users: {},
};
export default function tabReducers(state = initialState, action) {
  switch (action.type) {
    case actionTypes.GET_USERS:
      return { ...state, users: action.payload };
    default:
      return state;
  }
}
