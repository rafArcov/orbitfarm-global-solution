import axios from "axios";

const API_KEY = "4ad48d746d28a98739d08b448978af1a";

export const getWeatherByCity = async (city) => {
  const response = await axios.get(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=pt_br`
  );

  return response.data;
};