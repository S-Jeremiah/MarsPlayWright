export class LoginPage {
    constructor(page) {
        this.page = page;
        this.pageURL='http://localhost:5003/Home';
        this.SigninLink= page.locator("//a[@class='item' and text() ='Sign In']");
        this.usernameInput = page.locator("//input[@name='email']");
        this.passwordInput = page.locator("//input[@name='password']");
        this.loginButton = page.locator("//button[@class='fluid ui teal button']");
        
    }

    async navigateToLoginPage() {
        await this.page.goto(this.pageURL);
    }

    async login(username, password) {
        await this.SigninLink.click();
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}

