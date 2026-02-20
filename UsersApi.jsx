import axios from "axios";
const url = "http://localhost:3002/users";

export async function getUserData() {
  const res = await axios.get(url);
  return res.data;
}
export const createUserData = async (data) => {
  const res = await axios.post(url, data);
  return res.data;
};

export const updateUserData = async (id, data) => {
  const res = await axios.put(`${url}/${id}`, data);
  return res.data;
};

export const deleteUserData = async (id) => {
  await axios.delete(`${url}/${id}`);
};
