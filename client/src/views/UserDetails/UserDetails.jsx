import React from "react";
import { useParams, useSearchParams } from "react-router-dom";

const UserDetails = () => {
  const params = useParams();
  return <div>{params.id}</div>;
};

export default UserDetails;
