from playwright.sync_api import sync_playwright, expect

def test_ux(page):
    print("Navigating to login...")
    page.goto("http://localhost:5173")

    print("Logging in...")
    # Verify Login Inputs ARIA
    page.get_by_label("نام کاربری").fill("memarian")
    page.get_by_label("رمز عبور").fill("123")
    page.get_by_role("button", name="ورود به سامانه").click()

    # Wait for dashboard
    page.wait_for_timeout(1000)

    print("Navigating to department...")
    # Sidebar "بازرگانی"
    # Sidebar items are buttons.
    page.get_by_role("button", name="بازرگانی").click()

    print("Opening modal...")
    # 3. Open Modal
    page.get_by_role("button", name="+ هدف جدید").click()

    print("Verifying Close Button...")
    # 4. Verify Close Button ARIA
    close_btn = page.get_by_label("بستن")
    expect(close_btn).to_be_visible()

    print("Verifying Delete KR...")
    # 5. Verify Delete KR ARIA & Confirm
    # By default, there is one KR row.
    # The delete button has aria-label="حذف نتیجه کلیدی"
    delete_kr_btn = page.get_by_label("حذف نتیجه کلیدی").first
    expect(delete_kr_btn).to_be_visible()

    # Handle Dialog
    def handle_dialog(dialog):
        print(f"Dialog message: {dialog.message}")
        dialog.accept()

    page.on("dialog", handle_dialog)

    print("Clicking delete...")
    delete_kr_btn.click()

    print("Verifying deletion...")
    # 6. Verify KR input is gone (or check count)
    # The KR row inputs have placeholder "عنوان دستاورد"
    # Originally 1, now 0
    expect(page.get_by_placeholder("عنوان دستاورد")).to_have_count(0)

    # 7. Screenshot
    print("Taking screenshot...")
    page.screenshot(path="verification_ux.png")

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        try:
            test_ux(page)
            print("Test passed!")
        except Exception as e:
            print(f"Test failed: {e}")
            page.screenshot(path="verification_failed.png")
        finally:
            browser.close()
