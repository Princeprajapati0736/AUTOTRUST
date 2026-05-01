import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  selectedWheel: 'wheel1', // 'wheel1', 'wheel2', 'wheel3'
  selectedColor: '#00D4FF', // default Ice Cyan
  selectedMaterial: 'matte', // 'matte', 'gloss', 'metallic'
};

const configuratorSlice = createSlice({
  name: 'configurator',
  initialState,
  reducers: {
    setWheel: (state, action) => {
      state.selectedWheel = action.payload;
    },
    setColor: (state, action) => {
      state.selectedColor = action.payload;
    },
    setMaterial: (state, action) => {
      state.selectedMaterial = action.payload;
    },
  },
});

export const { setWheel, setColor, setMaterial } = configuratorSlice.actions;

export default configuratorSlice.reducer;
