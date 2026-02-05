## 2026-02-05 - Semantic Forms for Login
**Learning:** The application was using `div` wrappers with manual `onKeyDown` handlers for the login screen, which impedes accessibility and password manager integration.
**Action:** Always wrap input groups (especially login/data entry) in semantic `<form>` tags with `onSubmit` handlers to support implicit submission and accessibility tools.
