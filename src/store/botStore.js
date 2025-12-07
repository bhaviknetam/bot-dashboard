// src/store/botStore.js

import { create } from "zustand";

export const useBotStore = create((set) => ({
  bots: [],   // MUST be an array
  setBots: (updateFn) =>
    set((state) => {
      // If the caller passed a function, call it with previous array
      if (typeof updateFn === "function") {
        const result = updateFn(state.bots);

        // Ensure the output is ALWAYS an array
        if (!Array.isArray(result)) {
          console.error("❌ setBots update function did not return an array:", result);
          return { bots: [] };
        }

        return { bots: result };
      }

      if (!Array.isArray(updateFn)) {
        console.error("❌ setBots received non-array:", updateFn);
        return { bots: [] };
      }

      return { bots: updateFn };
    }),
}));
