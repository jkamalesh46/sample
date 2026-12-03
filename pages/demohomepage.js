exports.demohomepage=

class demohomepage{
    constructor(page){
        this.page=page
        this.productlist='.features_items'
        this.addtocartbtn='a[class="btn btn-default add-to-cart"]'
        this.cart='[class="fa fa-shopping-cart"]'
    }
    async addProducts(productName){
        const productLists = await this.page.$$(this.productlist)
        for (const product of productLists){
            if (productName=== await product.textcontent()){
                 await product.click()
            break;
            }
        }
       await this.page.locator(this.addtocartbtn).click()

    
    }
        async gotocart(){
            await this.page.locator(this.cart).click()
        }

    }
