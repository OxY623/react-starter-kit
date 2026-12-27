import { configureStore } from '@reduxjs/toolkit';

import rootReducer from '../reducers';

// configureStore adds Redux Toolkit defaults, thunk support, and DevTools integration.
const store = (initialState) =>
  configureStore({
    reducer: rootReducer,
    preloadedState: initialState,
  });

export default store;
