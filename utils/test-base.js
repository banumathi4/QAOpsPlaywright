const base = require('@playwright/test');

exports.customeTest = base.test.extend(
{
    testDataForOrder:
    {
        username: "banumathisekar7@gmail.com",
        password: "02@Banumathi",
        productName: "ZARA COAT 3"
    }
}
)