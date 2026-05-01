import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  savedCars: [
    { name: 'Nissan GT-R R35', year: 2023, hp: 565, score: 92, brand: 'Nissan' },
    { name: 'Subaru WRX STI', year: 2022, hp: 320, score: 78, brand: 'Subaru' },
    { name: 'Mitsubishi Evo X', year: 2015, hp: 290, score: 71, brand: 'Mitsubishi' },
  ],
};

const garageSlice = createSlice({
  name: 'garage',
  initialState,
  reducers: {
    addCarToGarage: (state, action) => {
      state.savedCars.push(action.payload);
    },
  },
});

export const { addCarToGarage } = garageSlice.actions;

export default garageSlice.reducer;
