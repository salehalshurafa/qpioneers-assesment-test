from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.common.by import By
from selenium.webdriver.common.action_chains import ActionChains

service = Service("C:/Users/suuser/Downloads/139.0.7258.66 chromedriver-win64/chromedriver-win64/chromedriver.exe")

options = Options()
options.add_argument("user-data-dir=C:/Users/suuser/AppData/Local/Google/Chrome/User Data")
options.add_argument("profile-directory=Default")

#options.add_experimental_option("detach", True)

options.add_experimental_option(
    "prefs",
    {
        "translate_whitelists": {},  # disable auto translate for all languages
        "translate": {"enabled": False},  # completely turn off translation
    },
)

options.debugger_address = "127.0.0.1:9222"


driver = webdriver.Chrome(options=options, service=service)

driver.get("http:/localhost:3000/")

sept_10 = driver.find_element(By.XPATH, "/html/body/main/div[2]/div[2]/div[1]/div/div/div[3]/div[11]")
sept_10.click()

driver.implicitly_wait(10)

pm_1 = driver.find_element(By.XPATH, "/html/body/main/div[2]/div[2]/div[2]/div/div/div/button[5]")
pm_1.click()

bookButton = driver.find_element(By.XPATH, "/html/body/main/div[2]/div[2]/div[2]/button/span")
bookButton.click()

login = driver.find_element(By.XPATH, "/html/body/div[2]/div/h2/span")
if (login.text == "الرجاء تسجيل الدخول"):
    print("Cannot book session, must log in!")

    loginWithGoogle = driver.find_element(By.XPATH, "/html/body/div[2]/div/div/button[1]")
    loginWithGoogle.click()

    selectAccount = driver.find_element(By.XPATH, '//*[@id="yDmH0d"]/div[1]/div[1]/div[2]/div/div/div[2]/div/div/div[1]/form/span/section/div/div/div/div/ul/li[1]/div')
    selectAccount.click()

    continueButton = driver.find_element(By.XPATH, '//*[@id="yDmH0d"]/c-wiz/main/div[3]/div/div/div[2]/div/div/button')
    continueButton.click()

    sept_10.click()
    pm_1.click()
    bookButton.click()

    check = driver.find_element(By.XPATH, "/html/body/div[2]/div/h2/span")
    if (check.text == "تأكيد معلومات الحجز"):
        confirmButton = driver.find_element(By.XPATH, "/html/body/div[2]/div/button[1]")
        confirmButton.click()

        result = driver.find_element(By.XPATH, "/html/body/div[2]/div/div[2]/span")
        if (result.text == "تم حجز الجلسة بنجاح! استخدم زر العودة للرجوع."):
            print(f"Successfully booked a session, system returned: {result.text}")
        else:
            print(f"Failed to book session, system returned: {result.text}")
else:
    check = driver.find_element(By.XPATH, "/html/body/div[2]/div/h2/span")
    if (check.text == "تأكيد معلومات الحجز"):
        confirmButton = driver.find_element(By.XPATH, "/html/body/div[2]/div/button[1]")
        confirmButton.click()

        result = driver.find_element(By.XPATH, "/html/body/div[2]/div/div[2]/span")
        if (result.text == "تم حجز الجلسة بنجاح! استخدم زر العودة للرجوع."):
            print(f"Successfully booked a session, system returned: {result.text}")
        else:
            print(f"Failed to book session, system returned: {result.text}")

