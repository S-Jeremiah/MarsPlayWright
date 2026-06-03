import{ test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';
import { Homepage } from '../Pages/Homepage';
import { CertificationPage } from '../Pages/CertificationPage';
import changepassword from '../Testdata/changepassword.json';
import logintestdata from '../Testdata/logintestdata.json';
import addcertification from '../Testdata/addcertification.json';
import deleteCertification from '../Testdata/deleteCertification.json';
test.describe('Mars Project Certification Tests', () => {
test.describe.configure({ mode: 'serial' });
test('AddCertification', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.login(logintestdata.changedPassword.emailId, logintestdata.changedPassword.password);
   const certificationPage = new CertificationPage(page);
    await certificationPage.openCertificationTab();
    await certificationPage.addCertification(
        addcertification.AddValidCertification.Certificate,
        addcertification.AddValidCertification.CertifiedFrom,
        addcertification.AddValidCertification.Year
    );
    await expect(certificationPage.messageBox).toHaveText(addcertification.AddValidCertification.Certificate + ' has been added to your certification');
});
 test('DeleteCertification', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.login(logintestdata.changedPassword.emailId, logintestdata.changedPassword.password);
    const certificationPage = new CertificationPage(page);
    await certificationPage.openCertificationTab();
    await certificationPage.addCertification(
        deleteCertification.DeleteCertification.Certificate,
        deleteCertification.DeleteCertification.CertifiedFrom,
        deleteCertification.DeleteCertification.Year
    );
    await expect(certificationPage.messageBox).toHaveText(deleteCertification.DeleteCertification.Certificate + ' has been added to your certification');
    await certificationPage.deleteCertification(
        deleteCertification.DeleteCertification.Certificate,
        deleteCertification.DeleteCertification.CertifiedFrom,
        deleteCertification.DeleteCertification.Year
    );
    
    await expect(certificationPage.messageBox.first()).toHaveText(deleteCertification.DeleteCertification.Certificate + ' has been deleted from your certification');
 });

});
