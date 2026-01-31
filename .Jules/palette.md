## 2025-02-18 - The Hidden Power of Semantic Forms
**Learning:** Even simple login screens benefit immensely from semantic `<form>` tags. It enables built-in browser behaviors like implicit submission on "Enter" and password manager integration, which `div` wrappers with `onClick` handlers completely miss.
**Action:** Always wrap input groups in a `<form>` tag, even if it's just a single input or a simple login, and use `onSubmit` instead of manual key handlers.
