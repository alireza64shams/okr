## 2024-05-22 - Global State Re-render Cascade
**Learning:** The entire application state resides in `App.jsx`, causing every small state update (like typing in a modal) to trigger a full app re-render. Expensive derived calculations like `totalProgress` were running on every keystroke.
**Action:** Move expensive derived state into `useMemo` and use lazy initialization for state to prevent double-renders on mount. Future refactor should split state or use a state manager.
