Feature: Ecommerce Validations

    @Regression
    Scenario: Placing the order
        Given login to Ecommerce application with "banumathisekar7@gmail.com" and "02@Banumathi"
        When Add "ZARA COAT 3" to Cart
        Then Verify "ZARA COAT 3" is displayed in the Cart
        When Enter valid details and Place the Order
        Then Verify order in present in the OrderHistory

    @Validations
    Scenario: Placing the order
        Given login to Ecommerce2 application with "<username>" and "<password>"
        Then Verify Error Message is displayed

        Examples:
            | username                  | password     |
            | banumathisekar7@gmail.com | 02@Banumathi |
            