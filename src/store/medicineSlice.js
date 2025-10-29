import { createSlice } from "@reduxjs/toolkit";

const readMedicines = () =>
  JSON.parse(localStorage.getItem("medicines") || "[]");

const writeMedicines = (list) =>
  localStorage.setItem("medicines", JSON.stringify(list));

export const medicineSlice = createSlice({
  name: "medicine",
  initialState: { list: [] },
  reducers: {
    loadMedicines: (state, action) => {
      const email = action.payload;
      const all = readMedicines();
      state.list = all.filter((m) => m.userEmail === email);
    },
    addMedicine: (state, action) => {
      const { email, name, stock } = action.payload;
      const all = readMedicines();
      const userMeds = all.filter((m) => m.userEmail === email);
      if (userMeds.length >= 5) {
        alert("Medicine limit reached (max 5).");
        return;
      }
      const newMed = {
        id: Date.now(),
        userEmail: email,
        name,
        stock,
        createdAt: new Date().toLocaleString(),
      };
      all.push(newMed);
      writeMedicines(all);
      state.list = all.filter((m) => m.userEmail === email);
    },
    updateMedicine: (state, action) => {
      const { id, name, stock, email } = action.payload;
      const all = readMedicines();
      const idx = all.findIndex((m) => m.id === id);
      if (idx !== -1) {
        all[idx] = { ...all[idx], name, stock };
      }
      writeMedicines(all);
      state.list = all.filter((m) => m.userEmail === email);
    },
    deleteMedicine: (state, action) => {
      const { id, email } = action.payload;
      let all = readMedicines().filter((m) => m.id !== id);
      writeMedicines(all);
      state.list = all.filter((m) => m.userEmail === email);
    },
  },
});

export const {
  loadMedicines,
  addMedicine,
  updateMedicine,
  deleteMedicine,
} = medicineSlice.actions;
export default medicineSlice.reducer;
