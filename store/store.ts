import AsyncStorage from "@react-native-async-storage/async-storage";
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { FLUSH, PAUSE, PERSIST, persistReducer, persistStore, PURGE, REGISTER, REHYDRATE } from "redux-persist";
import themeReducer from "./temaSlice";

// 1️⃣ Combinamos los reducers
const rootReducer = combineReducers({
  theme: themeReducer,
});

// 2️⃣ Configuramos redux-persist
const persistConfig = {
  key: "root",
  storage: AsyncStorage,
  whitelist: ["theme"], // Reducers que quieres persistir
};

// 3️⃣ Reducer persistido
const persistedReducer = persistReducer(persistConfig, rootReducer);

// 4️⃣ Creamos el store con middleware configurado
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignoramos las acciones internas de redux-persist que no son serializables
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

// 5️⃣ Persistor
export const persistor = persistStore(store);

// Tipos para TypeScript
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
