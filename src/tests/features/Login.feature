# Feature: App Authentication

  # US-01: Authenticate User

    # As a user,
    # I want to log in using my credentials,
    # so that I can securely access the application.

    # Acceptance Criteria:
      # AC1: A user can log in with valid credentials.                                -> TC_LOGIN_001
      # AC2: A user cannot log in with an incorrect password.                         -> TC_LOGIN_002
      # AC3: A user cannot log in with an incorrect username.                         -> TC_LOGIN_003
      # AC4: The username field is required.                                          -> TC_LOGIN_004
      # AC5: The password field is required.                                          -> TC_LOGIN_005
      # AC6: A locked-out user cannot access the application.                         -> TC_LOGIN_006
      # AC7: Successful authentication redirects the user to the inventory page.      -> TC_LOGIN_001
      # AC8: Failed authentication keeps the user on the login page.                  -> TC_LOGIN_002,3..6

  # US-02: Logout User

    # As an authenticated user,
    # I want to log out of the application,
    # so that I can securely end my session.

    # Acceptance Criteria:
      # AC1: An authenticated user can log out of the application.                      -> TC_LOGIN_007
      # AC2: Successful logout redirects the user to the login page.                    -> TC_LOGIN_007
      # AC3: The user cannot access the inventory page after logging out.               -> TC_LOGIN_007

@Login
Feature: Authentication

  Background:
    Given the user is on the login page

  @Smoke @Regression @Authentication @TC_LOGIN_001
  Scenario Outline: TC_LOGIN_001: Login with valid credentials
    When the user logs in with username "<username>" and password "<password>"
    Then the user should be redirected to the inventory page
    And the menu icon should be visible
    And the shopping cart icon should be visible

    Examples:
      | username      | password     |
      | standard_user | secret_sauce |

  @Regression @Authentication @TC_LOGIN_002
  Scenario Outline: TC_LOGIN_002: Login with valid username and wrong password
    When the user logs in with username "<username>" and password "<password>"
    Then the login error message should indicate invalid credentials "<expectedMessage>"
    And the user should remain on the login page

    Examples:
      | username      | password       | expectedMessage                                              |
      | standard_user | wrong_password | Username and password do not match any user in this service. |

  @Regression @Authentication @TC_LOGIN_003
  Scenario Outline: TC_LOGIN_003: Login with wrong username and valid password
    When the user logs in with username "<username>" and password "<password>"
    Then the login error message should indicate invalid credentials "<expectedMessage>"
    And the user should remain on the login page

    Examples:
      | username       | password     | expectedMessage                                              |
      | wrong_username | secret_sauce | Username and password do not match any user in this service. |

  @Regression @Authentication @TC_LOGIN_004
  Scenario Outline: TC_LOGIN_004: Login with empty username and valid password
    When the user logs in with username "<username>" and password "<password>"
    Then the login error message should indicate that the username is required "<expectedMessage>"
    And the user should remain on the login page

    Examples:
      | username | password     | expectedMessage      |
      |          | secret_sauce | Username is required |

  @Regression @Authentication @TC_LOGIN_005
  Scenario Outline: TC_LOGIN_005: Login with valid username and empty password
    When the user logs in with username "<username>" and password "<password>"
    Then the login error message should indicate that the password is required "<expectedMessage>"
    And the user should remain on the login page

    Examples:
      | username      | password | expectedMessage      |
      | standard_user |          | Password is required |

  @Regression @Authentication @TC_LOGIN_006
  Scenario Outline: TC_LOGIN_006: Login with a locked-out user
    When the user logs in with username "<username>" and password "<password>"
    Then the login error message should indicate that the user is locked out "<expectedMessage>"
    And the user should remain on the login page

    Examples:
      | username        | password     | expectedMessage                       |
      | locked_out_user | secret_sauce | Sorry, this user has been locked out. |

  @Smoke @Regression @Authentication @TC_LOGIN_007
  Scenario Outline: TC_LOGIN_007: Logout successfully and prevent access to the inventory page
    Given the user logs in with username "<username>" and password "<password>"
    And the user is on the inventory page
    When the user opens the navigation menu
    And the user selects logout
    Then the user should be redirected to the login page
    And the login button should be visible

    Examples:
      | username      | password     |
      | standard_user | secret_sauce |

