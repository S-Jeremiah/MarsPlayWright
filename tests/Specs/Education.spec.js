import{ test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';
import { Homepage } from '../Pages/Homepage';
import { EducationPage } from '../Pages/EducationPage';
import changepassword from '../Testdata/changepassword.json';
import logintestdata from '../Testdata/logintestdata.json';
import addeducation from '../Testdata/addeducation.json';
import deleteEducation from '../Testdata/deleteEducation.json';
test.describe('Mars Project Password Tests', () => {
test.describe.configure({ mode: 'serial' });
test('AddEducation', async ({ page }) => {

    //LoginPage
    const login=new LoginPage(page);
    await login.navigateToLoginPage();
    await login.login(logintestdata.changedPassword.emailId, logintestdata.changedPassword.password);
    //education page
    
    const educationPage=new EducationPage(page);
    await educationPage.openEducationTab();
    await educationPage.addEducation
    (addeducation.AddEducation.College,
     addeducation.AddEducation.Country,
     addeducation.AddEducation.Title,
    addeducation.AddEducation.Degree,
    addeducation.AddEducation.Year);
    await expect(educationPage.messageBox).toHaveText('Education has been added');
});
test('AddExistingEducation', async ({ page }) => {
    //LoginPage
    const login=new LoginPage(page);
    await login.navigateToLoginPage();
    await login.login(logintestdata.changedPassword.emailId, logintestdata.changedPassword.password);
    //education page    
    const educationPage=new EducationPage(page);
    await educationPage.openEducationTab();
    await educationPage.addEducation    
    (addeducation.ExistingEducation.College,    
        addeducation.ExistingEducation.Country,
        addeducation.ExistingEducation.Title,
        addeducation.ExistingEducation.Degree,
        addeducation.ExistingEducation.Year);
    await expect(educationPage.messageBox).toHaveText('This information is already exist.');
});

test('DeleteEducation', async ({ page }) => {
    //LoginPage
    const login=new LoginPage(page);
    await login.navigateToLoginPage();
    await login.login(logintestdata.changedPassword.emailId, logintestdata.changedPassword.password);
    //education page
    const educationPage=new EducationPage(page);
    await educationPage.openEducationTab();
    await educationPage.addEducation(
        deleteEducation.DeleteEducation.College,
     deleteEducation.DeleteEducation.Country,
     deleteEducation.DeleteEducation.Title,
     deleteEducation.DeleteEducation.Degree,
     deleteEducation.DeleteEducation.Year
    );
    await expect(educationPage.messageBox).toContainText('Education has been added');
    await educationPage.deleteEducation(deleteEducation.DeleteEducation.College,
     deleteEducation.DeleteEducation.Country,
     deleteEducation.DeleteEducation.Title,
     deleteEducation.DeleteEducation.Degree,
     deleteEducation.DeleteEducation.Year);
    await expect(educationPage.messageBox).toBeVisible();

});
});