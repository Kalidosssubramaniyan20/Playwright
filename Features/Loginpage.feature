Feature: SauceDemo Login

      Scenario: Successful Login
        Given user is on the SauceDemo login page
        When  user enters username and password
        And   user clicks on login button
        Then  user should be logged in successfully