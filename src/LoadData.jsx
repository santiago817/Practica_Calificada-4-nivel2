// src/LoadData.jsx
import axios from "axios";

const fetchData = async () => {
  try {
    const response = await axios.get("/data/sample.json");
    console.log("Datos cargados desde LoadData:", response.data.entries);
    return response.data.entries; 
  } catch (error) {
    console.error("Error al cargar datos:", error);
    throw error; 
  }
};

export default fetchData;
