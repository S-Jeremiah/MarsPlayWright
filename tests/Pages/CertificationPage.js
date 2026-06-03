export class CertificationPage {
    constructor(page) {
        this.page = page;
        this.pageURL = 'http://localhost:5003/Home';  
        this.certificationTab = page.locator("//a[@data-tab='fourth']");
        this.addNewButton= page.locator("//div[@data-tab='fourth']//div[contains(@class,'ui teal button') and text()='Add New']");
        this.certificationInput = page.locator("//input[@placeholder='Certificate or Award']");
        this.certificationFromInput = page.locator("//input[@placeholder='Certified From (e.g. Adobe)']");
        this.yearDropdown= page.locator("//div[@data-tab='fourth']//select[@name='certificationYear']");
        this.addBtn= page.locator("//div[@data-tab='fourth']//input[@type='button' and @value='Add']");
        this.cancelBtn= page.locator("//div[@data-tab='fourth']//input[@type='button' and @value='Cancel']");
        this.messageBox= page.locator("//div[@class='ns-box-inner']");
        this.editIcon=page.locator("//div[@data-tab='fourth']//i[@class='outline write icon']");
        this.updateBtn= page.locator("//div[@data-tab='fourth']//input[@type='button' and @value='Update']");
        this.certificationRows = page.locator("//div[@data-tab='fourth']//tbody//tr");
    }
    async openCertificationTab() {
        await this.certificationTab.click();
    }
    async addCertification(Certification, CertifiedFrom, Year) {
        await this.addNewButton.click();
        await this.certificationInput.fill(Certification);
        await this.certificationFromInput.fill(CertifiedFrom);
    }
    async SelectYear(Year) {
        await this.yearDropdown.selectOption(Year);
    }
    
    async addCertification(Certification, CertifiedFrom, Year) {
        await this.addNewButton.click();
        await this.certificationInput.fill(Certification);
        await this.certificationFromInput.fill(CertifiedFrom);
        await this.SelectYear(Year);
        await this.addBtn.click();
    }
        async deleteCertification(Certification, CertifiedFrom, Year) {
        const rows = await this.certificationRows.elementHandles();
        for (const row of rows) {
            const cells = await row.$$("td");
            const certificationText = (await cells[0].textContent()).trim();
            const certifiedFromText = (await cells[1].textContent()).trim();
            const yearText = (await cells[2].textContent()).trim();
            console.log(
                certificationText,
                certifiedFromText,
                yearText
            );  
            if (
                certificationText.includes(Certification) &&
                certifiedFromText.includes(CertifiedFrom) &&
                yearText.includes(Year)
            ) {
                const deleteButton = await row.$("i.remove.icon");
                await deleteButton.click();
                break;
            }
        }
    }
}
