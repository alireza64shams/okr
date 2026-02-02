## 2024-05-23 - Accessibility in Legacy React Forms
**Learning:** Found critical accessibility gap in login forms using `div` wrappers + `onKeyDown` instead of semantic `<form>` tags. This prevents password managers from working correctly and breaks implicit submission.
**Action:** Always refactor input groups into `<form>` tags with `onSubmit` handlers. Verify with `page.get_by_role('form')` or `page.locator('form')`.
