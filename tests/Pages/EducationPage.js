export class EducationPage {
    constructor(page) {
        this.page = page;
        this.pageURL = 'http://localhost:5003/Home';  
        this.educationLink = page.locator("//a[@data-tab='third']");
        this.addNewButton= page.locator("//div[@data-tab='third']//div[contains(@class,'ui teal button') and text()='Add New']");
        this.collegeInput = page.locator("//input[@placeholder='College/University Name']");
        this.countryDropdown = page.locator("//div[@data-tab='third']//select[@name='country']");
        this.titleDropdown = page.locator("//div[@data-tab='third']//select[@name='title']");
        this.degreeInput = page.locator("//input[@placeholder='Degree']");
        this.yearDropdown= page.locator("//div[@data-tab='third']//select[@name='yearOfGraduation']");
        this.addBtn= page.locator("//div[@data-tab='third']//input[@type='button' and @value='Add']");
        this.messageBox= page.locator("//div[@class='ns-box-inner']");
        this.educationRows= page.locator("//div[@data-tab='third']//table/tbody/tr");
    }
    async openEducationTab() {
        await this.educationLink.click();
    }   
    
    async SelectCountry(country) {
        await this.countryDropdown.selectOption(country);
    }
    async SelectTitle(title) {
        await this.titleDropdown.selectOption(title);
    }
    async SelectYear(year) {
        await this.yearDropdown.selectOption(year);
    }

    async addEducation(College, Country, Title, Degree, Year) {
        await this.addNewButton.click();
        await this.collegeInput.fill(College);
        await this.SelectCountry(Country);
        await this.SelectTitle(Title);
        await this.degreeInput.fill(Degree);
        await this.SelectYear(Year);
        await this.addBtn.click();

    }
     
    async deleteEducation(College, Country, Title, Degree, Year) {
        const rows = await this.educationRows.elementHandles();
        for (const row of rows) {
            const cells = await row.$$("td");      
            const countryText = (await cells[0].textContent()).trim();     
            const collegeText = (await cells[1].textContent()).trim();
            const titleText = (await cells[2].textContent()).trim();
            const degreeText = (await cells[3].textContent()).trim();
            const yearText = (await cells[4].textContent()).trim();
            console.log(
            
            countryText,collegeText,titleText,degreeText,yearText
                    );
            if (
                    collegeText.includes(College) &&
                        countryText.includes(Country) &&
                    titleText.includes(Title) &&
                        degreeText.includes(Degree) &&
                    yearText.includes(Year)
             )
            {
                const deleteButton = await row.$("i.remove.icon");
                await deleteButton.click();
                break;
            }
        }
       
    }
}