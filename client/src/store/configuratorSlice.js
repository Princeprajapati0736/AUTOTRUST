import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  selectedColor: { id: 'black', name: 'Nero Noctis', hex: '#000000', price: 0 },
  selectedWheel: { id: 'standard', name: '20" Standard Alloy', price: 0 },
  selectedCaliper: { id: 'black', name: 'Nero Caliper', hex: '#111111', price: 0 },
  selectedInterior: { id: 'black_leather', name: 'Nero Ade Leather', price: 0 },
  selectedAccessories: [],
  basePrice: 250000,
  totalPrice: 250000,
};

const calculateTotal = (state) => {
  const colorPrice = state.selectedColor?.price || 0;
  const wheelPrice = state.selectedWheel?.price || 0;
  const caliperPrice = state.selectedCaliper?.price || 0;
  const interiorPrice = state.selectedInterior?.price || 0;
  const accessoriesPrice = state.selectedAccessories.reduce((acc, item) => acc + item.price, 0);
  
  state.totalPrice = state.basePrice + colorPrice + wheelPrice + caliperPrice + interiorPrice + accessoriesPrice;
};

const configuratorSlice = createSlice({
  name: 'configurator',
  initialState,
  reducers: {
    setColor: (state, action) => {
      state.selectedColor = action.payload;
      calculateTotal(state);
    },
    setWheel: (state, action) => {
      state.selectedWheel = action.payload;
      calculateTotal(state);
    },
    setCaliper: (state, action) => {
      state.selectedCaliper = action.payload;
      calculateTotal(state);
    },
    setInterior: (state, action) => {
      state.selectedInterior = action.payload;
      calculateTotal(state);
    },
    toggleAccessory: (state, action) => {
      const accessory = action.payload;
      const exists = state.selectedAccessories.find(a => a.id === accessory.id);
      
      if (exists) {
        state.selectedAccessories = state.selectedAccessories.filter(a => a.id !== accessory.id);
      } else {
        state.selectedAccessories.push(accessory);
      }
      calculateTotal(state);
    },
    resetConfigurator: () => initialState,
  },
});

export const { setColor, setWheel, setCaliper, setInterior, toggleAccessory, resetConfigurator } = configuratorSlice.actions;

export default configuratorSlice.reducer;
