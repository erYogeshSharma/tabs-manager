import { Box, CircularProgress, Container, Divider, Stack, Typography } from "@mui/material";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { getUsers } from "../../store/actions/tabsActions";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import moment from "moment";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [loading, setLoading] = useState(true);
  const { users } = useSelector((state) => state?.tabs);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(getUsers(setLoading));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Container maxWidth="lg">
      <Box>
        <Stack alignItems="flex-start">
          <Typography variant="h5" color="text.primary">
            Feeders
          </Typography>
        </Stack>
        <Stack pb={1}>
          <Divider />
        </Stack>
        {loading ? (
          <CircularProgress />
        ) : (
          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
              <TableHead>
                <TableRow>
                  <TableCell>
                    <b>Username</b>
                  </TableCell>
                  <TableCell align="right">
                    <b>Joined</b>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {users.map((row, i) => (
                  <TableRow onClick={() => navigate(`/user/${row?._id}`)} key={i} sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
                    <TableCell component="th" scope="row">
                      {row?.key}
                    </TableCell>
                    <TableCell align="right">{moment(row?.createdAt).format("DD MMM YYYY")}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Box>
    </Container>
  );
};

export default Home;
