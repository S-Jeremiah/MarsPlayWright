import{ test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';
import { Homepage } from '../Pages/Homepage';
import changepassword from '../Testdata/changepassword.json';
import logintestdata from '../Testdata/logintestdata.json';
test.describe('Mars Project Password Tests', () => {
test.describe.configure({ mode: 'serial' });
test('MarsProject', async ({ page }) => {

    //LoginPage
    const login=new LoginPage(page);
    await login.navigateToLoginPage();
    await login.login(logintestdata.ValidLogin.emailId, logintestdata.ValidLogin.password);
});

test('ChangePassword', async ({ page }) => {
    //LoginPage
    const login=new LoginPage(page);
    await login.navigateToLoginPage();
    await login.login(logintestdata.ValidLogin.emailId, logintestdata.ValidLogin.password);
    //homepage
    const homepage=new Homepage(page);
    await homepage.changePassword
    (changepassword.validChange.currentPassword,
         changepassword.validChange.newPassword, 
         changepassword.validChange.confirmPassword);
    await expect(homepage.messageBox).toHaveText('Password Changed Successfully');

});
test ('mismatchedPassword', async ({ page }) => {
    //LoginPage
    const login=new LoginPage(page);
    await login.navigateToLoginPage();
    await login.login(logintestdata.changedPassword.emailId, logintestdata.changedPassword.password);
    //homepage
    const homepage=new Homepage(page);
    await homepage.changePassword
    (changepassword.mismatchpassword.currentPassword,
            changepassword.mismatchpassword.newPassword,
            changepassword.mismatchpassword.confirmPassword);
    await expect(homepage.messageBox).toHaveText('Passwords does not match')
});
});