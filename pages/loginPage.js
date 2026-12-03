exports.loginPage = 


class loginPage {
    constructor(page){
        this.page = page;
        this.loginLink = '#login2'
        this.usernameInput = '#loginusername'
        this.passwordInput = '#loginpassword'
        this.loginBtn = '//button[text()="Log in"]'

    }
    
 async goToUrl(){
    await this.page.goto('https://www.demoblaze.com/index.html')

 }  
async login(userName,passWord){
    await this.page.locator(this.loginLink).click()
    await this.page.locator(this.usernameInput).fill(userName)
    await this.page.locator(this.passwordInput).fill(passWord)
    await this.page.locator(this.loginBtn).click()
}


}
