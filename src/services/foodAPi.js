import axios from "axios";

const API = axios.create({
  baseURL: "https://www.themealdb.com/api/json/v1/1",
});

export const fetchMeals = (query = "") =>
  API.get(`/search.php?s=${query}`);

export const fetchMealById = (id) =>
  API.get(`/lookup.php?i=${id}`);
