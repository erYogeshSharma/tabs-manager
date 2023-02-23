import * as api from "../../api/index";
import * as actionTypes from "../actionTypes";
import { toast } from "react-toastify";
export const getUsers = (setLoading) => async (dispatch) => {
  setLoading(true);
  try {
    const { data } = await api.getUsers();
    if (data) {
      dispatch({ type: actionTypes.GET_USERS, payload: data });
    }
    setLoading(false);
    toast.success(data?.success);
  } catch (error) {
    dispatch({ type: actionTypes.SET_ERRORS, payload: error.response?.data });
    toast.error(error?.response?.data?.error);
    setLoading(false);
  }
};
