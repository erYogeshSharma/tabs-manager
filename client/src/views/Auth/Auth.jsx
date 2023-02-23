import { LoadingButton } from "@mui/lab";
import { Container, Divider, Paper, TextField, Typography } from "@mui/material";
import { Stack } from "@mui/system";
import React from "react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { login } from "../../store/actions/authActions";

const isEmpty = (value) =>
  value === undefined ||
  value === null ||
  (typeof value === "object" && Object.keys(value).length === 0) ||
  (typeof value === "string" && value.trim().length === 0);

const validateForm = (form) => {
  const errors = {};
  const name = form?.name;
  const code = form?.code;

  if (!(name.length > 0)) {
    errors.name = "username is required";
  }
  if (!(code.length > 0)) {
    errors.code = "code is required";
  }

  return { errors, isValid: isEmpty(errors) };
};

const Auth = () => {
  const [form, setForm] = useState({ name: "", code: "" });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    const { errors, isValid } = validateForm(form);
    setErrors(errors);
    if (isValid) {
      dispatch(login(form, setLoading, navigate));
    }
  };

  const handleChange = (e) => {
    setErrors({ ...errors, [e.target.name]: "" });
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  return (
    <Container maxWidth="xl">
      <Stack height="100vh" alignItems="center" justifyContent="center">
        <Paper elevation={3}>
          <form onSubmit={handleSubmit}>
            <Stack p={2} sx={{ minWidth: "400px" }} spacing={2}>
              <Typography variant="h4" color="text.primary">
                Admin Login
              </Typography>
              <Divider />
              <TextField
                name="name"
                onChange={handleChange}
                // error={errors.hasOwnProperty("name")}
                helperText={errors?.name}
                size="small"
                variant="outlined"
                label="Username"
                required
              />
              <TextField
                type="password"
                name="code"
                onChange={handleChange}
                // error={errors.hasOwnProperty("code")}
                helperText={errors?.code}
                size="small"
                variant="outlined"
                label="Assess Code"
                required
              />
              <LoadingButton loading={loading} type="submit" onClick={handleSubmit} variant="contained" disableElevation>
                Login
              </LoadingButton>
            </Stack>
          </form>
        </Paper>
      </Stack>
    </Container>
  );
};

export default Auth;
