//const base = require('@playwright/test');
import {test as baseTest} from '@playwright/test'; 
interface TestDataForOrder{
    username: string;
    password: string;
    productName: string;
}

export const customTest =baseTest.extend<{testDataForOrder:TestDataForOrder}>(
{
    testDataForOrder:
    {
        username: "banumathisekar7@gmail.com",
        password: "02@Banumathi",
        productName: "ZARA COAT 3"
    }
}
)