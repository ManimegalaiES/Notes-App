import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/notes", // ✅ correct backend endpoint
});


export const createNote = async (note) => {
  const res = await API.post("/", note);
  return res.data;
};

export const getNotes = async (page = 1, limit = 5) => {
  const res = await API.get("/", { params: { page, limit } });
  return res.data;
};
