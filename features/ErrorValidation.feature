Feature: Ecommerce Validations

    @Validations
    Scenario Outline: Placing the order
        Given login to Ecommerce2 application with "<username>" and "<password>"
        Then Verify Error Message is displayed

        Examples:
            | username                  | password     |
            | banumathisekar7@gmail.com | 02@Banumathi |
            | banumathi@gmail.com       | 02@Banum     |
