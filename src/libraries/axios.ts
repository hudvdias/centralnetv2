import Axios from "axios";

export const api = Axios.create({
  baseURL: "http://localhost:3000",
});

export const database = Axios.create({
  baseURL: "/database.json",
});
