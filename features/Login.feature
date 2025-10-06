Feature: Login functinality

Background: Login with credentials
//Scenario: Login with credentials
Given Admin is on Login Page
When Enters username and password and clicks on Sign in button
Then Admin logged in successfully

@TestCase123
Scenario Outline: Verify Web Application in the project board
When Navigate to Web Application
Then verify "<Task>" is in the "<column>" 
And confirm tags "<confirmTags>"
Examples:
|projectType    | Task                        |column     |confirmTags          |
|Web Application|Implement user authentication|To Do      |Feature, High Priority|
|Web Application|Fix navigation bug           |To Do      |Bug                  |
|Web Application|Design system updates        |In Progress|Design               |


@TestCase456
Scenario Outline: Verify Mobile Application in the project board
When  Navigate to Mobile Application
Then verify "<Task>" is in the "<column>" 
And confirm tags "<confirmTags>"
Examples:
|projectType        | Task                   |column     |confirmTags              |
|Mobile Application |Push notification system|To Do      |Feature                  |
|Mobile Application |Offline mode            |In Progress|Feature, High Priority   |
|Mobile Application |App icon design         |Done       |Design                   |

