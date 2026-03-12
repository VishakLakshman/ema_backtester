import axios from "axios";

export const runBacktest = async (params) => {
  const res = await axios.post("http://localhost:8000/backtest", params);
  return res.data;
};