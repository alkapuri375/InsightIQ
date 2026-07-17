export const saveDataset = (data) => {
  localStorage.setItem("dataset", JSON.stringify(data));
};

export const loadDataset = () => {
  const data = localStorage.getItem("dataset");
  return data ? JSON.parse(data) : null;
};

export const clearDataset = () => {
  localStorage.removeItem("dataset");
};