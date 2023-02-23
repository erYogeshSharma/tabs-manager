import * as api from "../../api/index";
import * as actionTypes from "../actionTypes";
import { toast } from "react-toastify";
export const login = (form, setLoading, navigate) => async (dispatch) => {
  setLoading(true);
  try {
    const { data } = await api.login(form);
    if (data) {
      localStorage.setItem("user", JSON.stringify(data));

      dispatch({ type: actionTypes.AUTH, payload: data });
      navigate("/home");
    }
    setLoading(false);
    toast.success(data?.success);
  } catch (error) {
    dispatch({ type: actionTypes.SET_ERRORS, payload: error.response?.data });
    toast.error(error?.response?.data?.error);
    setLoading(false);
  }
};
