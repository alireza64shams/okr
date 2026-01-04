from playwright.sync_api import sync_playwright, expect

def test_a11y_improvements(page):
    # 1. Login Screen
    page.goto("http://localhost:5173")

    # Verify aria-labels on inputs
    # Note: get_by_label matches aria-label
    user_input = page.get_by_label("نام کاربری")
    pass_input = page.get_by_label("رمز عبور")

    expect(user_input).to_be_visible()
    expect(pass_input).to_be_visible()

    page.screenshot(path="verification/1_login_a11y.png")
    print("Login inputs verified")

    # Login
    user_input.fill("memarian")
    pass_input.fill("123")
    page.get_by_role("button", name="ورود به سامانه").click()

    # 2. Dashboard - Notification Button
    # Verify notification button aria-label
    notif_btn = page.get_by_label("اعلان‌ها")
    expect(notif_btn).to_be_visible()

    page.screenshot(path="verification/2_dashboard_a11y.png")
    print("Notification button verified")

    # 3. Modal - Open "New Goal" (assuming user has permission or logic allows)
    # The user 'memarian' is CEO, so they should see buttons.
    # Check for "goal new" button.
    # The text is "+ هدف جدید"

    # First, we need to be in a department view or similar where the button exists.
    # Dashboard view shows charts.
    # Let's navigate to "agreements" or "department" via sidebar.
    # Sidebar: "منابع انسانی" (Human Resources) -> id 4
    page.get_by_role("button", name="منابع انسانی").click()

    # Now in department view.
    # Click "+ هدف جدید"
    page.get_by_role("button", name="+ هدف جدید").click()

    # 4. Modal - Close Button and others
    # Close button has aria-label="بستن"
    close_btn = page.get_by_label("بستن")
    expect(close_btn).to_be_visible()

    # Check for remove KR button
    # The default modal has one empty KR row.
    # The remove button should be there.
    # aria-label="حذف نتیجه کلیدی"
    remove_kr_btn = page.get_by_label("حذف نتیجه کلیدی").first
    expect(remove_kr_btn).to_be_visible()

    # Check for remove Dependency button
    # Add a dependency first
    page.get_by_role("button", name="+ درخواست تفاهم‌نامه").click()
    remove_dep_btn = page.get_by_label("حذف وابستگی").first
    expect(remove_dep_btn).to_be_visible()

    page.screenshot(path="verification/3_modal_a11y.png")
    print("Modal buttons verified")

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        try:
            test_a11y_improvements(page)
        except Exception as e:
            print(f"Error: {e}")
            page.screenshot(path="verification/error.png")
        finally:
            browser.close()
