const {test, expect} = require("@playwright/test")

test("Create Customer and Delete Customer", async({page})=>{
    await page.goto("https://sgtestinginstituteapp.onrender.com/")
    await page.waitforTimeout(3000)
    await page.locator("//input[@name='username']").fill("Gouripp")
    await page.locator("//input[@name='password']").fill("gouri")
    await page.locator("//button[text()='Sign In']").click()
    await page.waitforTimeout(3000)
    await page.locator("//a[text()='Customers']").click()
    await page.locator("//a[text()='Add Customer']").click()
    await page.getByPlaceholder("Enter customer name").fill("Gouri")
})