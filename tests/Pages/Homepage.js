export class Homepage {
    constructor(page) {
        this.page = page;
        this.pageURL='http://localhost:5003/Home';
        this.hiuserbtn= page.locator("//div[@class='ui compact menu']//span[contains(@class,'dropdown') and contains(@class,'link')][last()]");
        this.changePasswordLink= page.locator("//div[contains(@class,'menu') and contains(@class,'transition')]//a[normalize-space()='Change Password']")
        this.currentpassowrdtab = page.locator("//input[@placeholder='Current Password']");
        this.newpasswordtab= page.locator("//input[@placeholder='New Password']");
        this.confirmpasswordtab=page.locator("//input[@placeholder='Confirm Password']");
        this.savebtn= page.locator("//button[@type='button' and normalize-space()='Save']");
        this.messageBox= page.locator("//div[@class='ns-box-inner']");
    }

    async navigateToHomepage() {
        await this.page.goto(this.pageURL);
    }
    async changePassword(currentPassword, newPassword, confirmPassword) {
        await this.hiuserbtn.click();
        await this.changePasswordLink.click();
        await this.currentpassowrdtab.fill(currentPassword);
        await this.newpasswordtab.fill(newPassword);
        await this.confirmpasswordtab.fill(confirmPassword);
        await this.savebtn.click();

        
    }
}
