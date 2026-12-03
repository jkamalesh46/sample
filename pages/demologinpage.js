exports.demologinpage=

class demologinpage{
    constructor(page){
        this.page=page;
        this.loginlink='[style="color: orange;"]'
        this.mailid='[data-qa="login-email"]'
        this.password='[type="password"]'
        this.loginbutton='[data-qa="login-button"]'

    }
    async gotourl(){
        await this.page.goto('https://automationexercise.com/login')

    }
    async login(mailid,passWord){
        await this.page.locator(this.loginlink).click()
        await this.page.locator(this.mailid).fill(mailid)
        await this.page.locator(this.passWord).fill(passWord)
        await this.page.locator(this.loginbutton).click()
    }
}