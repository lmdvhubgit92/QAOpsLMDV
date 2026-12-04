Feature: Ecommerce Validations
  Everybody wants to know when it's Friday

  Scenario: Placing the Order
    Given a loggin to Ecommerce application with "udemytest92@test.com" and "Test12345*"
    When add "ZARA COAT 3" to cart
    Then verify that "ZARA COAT 3" is added to the cart
    When Enter valid details and Place the Order
    Then Validate the order is present in the Order History
