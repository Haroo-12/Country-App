import axios from "axios";

const api = axios.create({
  baseURL: "https://countriesnow.space/api/v0.1",
});

// Get all countries with flags
export const getCountryData = () => {
  return api.get("/countries/flag/images");
};

// Get single country (frontend filter karega)
export const getCountryIndData = async (name) => {
  const res = await api.get("/countries/flag/images");

  const country = res.data.data.find(
    (c) => c.name.toLowerCase() === name.toLowerCase()
  );

  return { data: country };
};
