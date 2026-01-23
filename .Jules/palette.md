# Palette's Journal

## 2025-05-18 - Destructive Action Safeguards
**Learning:** Destructive actions (like deleting items) placed inside complex modals are prone to accidental clicks, especially when the UI is dense. Users often confuse "closing" or "removing" specific rows with closing the modal itself.
**Action:** Always guard deletion of user-generated content (like KRs or Dependencies) with a native confirmation dialog (`window.confirm`) and clear ARIA labels, even in "prototype" or internal tools. This is a critical safety layer that is cheap to implement but high value.
