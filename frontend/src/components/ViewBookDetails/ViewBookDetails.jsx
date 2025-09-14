import React, { useEffect,useState } from "react";
import axios from "axios";
import Loader from "../Loader/Loader";
import { useParams } from "react-router-dom";

const ViewBookDetails = () => {
    const { id } = useParams();
    console.log(id);
   const [Data, setData] = useState();
  useEffect(() => {
    const fetch = async () => {
      const response = await axios.get(
        "http://localhost:1000/api/v1/get-all-books"
      );
     
      setData(response.data.data);
    };
    fetch();
  },[]);
}

export default ViewBookDetails;