import { configureStore } from '@reduxjs/toolkit';
import configuratorReducer from './configuratorSlice';
import garageReducer from './garageSlice';

export const store = configureStore({
  reducer: {
    configurator: configuratorReducer,
    garage: garageReducer,
  },
});
