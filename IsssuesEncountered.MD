# Issues Encountered
## UI Issues
* Login
    1.  Login page does not have error handling when using an invalid username.
    steps to reproduce
        1.  Go to https://wmxrwq14uc.execute-api.us-east-1.amazonaws.com/Prod/Account/LogIn
        2.  Enter invalid username
        3.  Enter valid password
        4.  Click on Login button
        
        Actual: No error Messages are displayed in UI, instead This Page isn't working right now is displayed
        ![alt text](image.png)
        Expected: Error messages should be displayed in UI


* Add Employee Form
    1.  First name / Last Name / Dependents fields allows more than 1000 characters and numbers.
    Steps to Reproduce
        1.  Login into Paylocity benefits dashboard site
        2.  Clik on Add Employee
        3.  In First Name field enter more than 1000 characters and numbers.
        3.  In Last Name field enter more than 1000 characters and numbers.
        4.  In Dependendent field enter long string including special characters and numbers.
        4.  Click the Add button.
        
        Actual: No error Messages are displayed in UI
        Expected: Error messages should be displayed in UI 
    


    2.  When Adding Invalid Dependents in employee field, the UI does not display any error message. and it allows to add Employee by removing the invalid characters from the field.
    Steps to Reproduce
        1.  Login into Paylocity benefits dashboard site
        2.  Clik on Add Employee
        3.  In Dependents field enter special characters and numbers ex: 12@#$%^&*().
        4.  Click the Add button.
        
        Actual: No error Messages are displayed in UI, and emplyee is added successfully. with dependents field value as 12
        Expected: Error messages should be displayed in UI 

    2.  Employee can be registered using a long white space string in between the name.  
    Steps to Reproduce
        1.  Login into Paylocity benefits dashboard site
        2.  Clik on Add Employee
        3.  In First Name field enter a long white space string in between the name. ex. "test                                  name"
        4.  Click the Add button.
        
        Actual: Employee is added successfully.
        Expected: Error messages should be displayed in UI 

    
    3.  Last name/ First name field does not have any characters limit.  Should have a limit of characters as suggestion.
        steps to reproduce
        1.  Login into Paylocity benefits dashboard site
        2.  Clik on Add Employee
        3.  In First Name field enter more than 1000 characters.
       
        Actual: No error Messages are displayed in UI.
        Expected: Error messages should be displayed in UI informing the user that the field has a limit of characters.

    3.  Dependant field allows decimals.
    steps to reproduce
        1.  Login into Paylocity benefits dashboard site
        2.  Clik on Add Employee
        3.  In Dependents field enter a decimal number. ex. 1.5
        4.  Click the Add button.
        
        Actual: Employee is added successfully with dependents field value as 1.
        Expected: Error messages should be displayed in UI informing the user that the field does not allow decimals.

    4. When click on Edit Employee Action Button, the modal name shows as Add Employee.  Should show as Edit Employee.
    steps to reproduce
        1.  Login into Paylocity benefits dashboard site
        2.  Clik on Edit Employee Action Button
        3.  Observe the modal name
        
        Actual: The modal name shows as Add Employee.
        Expected: The modal name should show as Edit Employee.




## API Issues

1. When adding a Negative Salary, the API returns a 200 OK instead of a 400 Bad Request.
steps to reproduce
    1. Do a request to api/Employees with a negative salary.
    curl --location 'https://wmxrwq14uc.execute-api.us-east-1.amazonaws.com/Prod/api/Employees' \
    --header 'Content-Type: application/json' \
    --data-raw '{
        "firstName": "test",
        "lastName": "test",
        "dependants": 1,
        "expiration": "2025-12-31",
        "salary": -100
    }'
    2. Observe the response code.
    
    Actual: The response code is 200 OK.
    Expected: The response code should be 400 Bad Request.

2. When adding a Employee by providing an ID, the API returnts a different expiration date in the getEmployeeById response.
steps to reproduce
    1. Do a request to api/Employees with a specific date in the expiration field.
    curl --location 'https://wmxrwq14uc.execute-api.us-east-1.amazonaws.com/Prod/api/Employees' \
    --header 'Content-Type: application/json' \
    --data-raw '{
        "id": "11111111-1111-1111-1111-111111111111",
        "firstName": "test",
        "lastName": "test",
        "dependants": 1,
        "expiration": "2025-12-31",
        "salary": 100
    }'
    2. Do a request to api/Employees/{id} with the same id provided in the previous request.
    uuid= from step 1
    curl --location 'https://wmxrwq14uc.execute-api.us-east-1.amazonaws.com/Prod/api/Employees/{uuid}' 
    3. Observe the expiration date in the response.
    
    Actual: The expiration date is different from the one provided in the request.
    Expected: The expiration date should be the same as the one provided in the request.

3. When adding an Employee with Special characters in the firstName or lastName, the API returns a 200 OK instead of a 400 Bad Request.
steps to reproduce
    1. Do a request to api/Employees with Special characters in the firstName or lastName.
    curl --location 'https://wmxrwq14uc.execute-api.us-east-1.amazonaws.com/Prod/api/Employees' \
    --header 'Content-Type: application/json' \
    --data-raw '{
        "firstName": "test@#$%^&*()",
        "lastName": "test",
        "dependants": 1,
        "expiration": "2025-12-31",
        "salary": 100
    }'  
    2. Observe the response code.
    
    Actual: The response code is 200 OK.
    Expected: The response code should be 400 Bad Request.

4. When adding an employee with an invalid expiration date format, the API returns a 405 Method Not Allowed instead of a 400 Bad Request with a message informing the user that the date format is invalid.
steps to reproduce
    1. Do a request to api/Employees with an invalid expiration date format.
    curl --location 'https://wmxrwq14uc.execute-api.us-east-1.amazonaws.com/Prod/api/Employees' \
    --header 'Content-Type: application/json' \
    --data-raw '{
        "firstName": "test",
        "lastName": "test",
        "dependants": 1,
        "expiration": "2025-13-32",
        "salary": 100
    }'  
    2. Observe the response code.
    
    Actual: The response code is 405 Method Not Allowed.
    Expected: The response code should be 400 Bad Request with a message informing the user that the date format is invalid.

5. when adding an employee with an invalid salary like 111. withoud decimal or 2 decimals the API returns a 403 Method Not Allowed instead of a 400 Bad Request with a message informing the user that the salary value is invalid.
steps to reproduce
    1. Do a request to api/Employees with an invalid salary like 111. withoud decimal or 2 decimals.
    curl --location 'https://wmxrwq14uc.execute-api.us-east-1.amazonaws.com/Prod/api/Employees' \
    --header 'Content-Type: application/json' \
    --data-raw '{
        "firstName": "test",
        "lastName": "test",
        "dependants": 1,
        "expiration": "2025-12-31",
        "salary": 111. or 11.0.
    }'  
    2. Observe the response code.
    
    Actual: The response code is 403 Method Not Allowed.
    Expected: The response code should be 400 Bad Request with a message informing the user that the salary value is invalid.    

6. delete employee by id returns 405 Method Not Allowed even when the uuid is not provided.
steps to reproduce
    1. Do a request to api/Employees/{id} without providing an id.
    curl --location 'https://wmxrwq14uc.execute-api.us-east-1.amazonaws.com/Prod/api/Employees/{id}' \  
    2. Observe the response code.
    
    Actual: The response code is 405 Method Not Allowed.
    Expected: The response code should be 400 Bad Request with a message informing the user that the id is required.

7. Get Employee by ID returns 200 OK even when the uuid is not provided.  Should return 400 Bad Request with a message informing the user that the id is required.  Also should return 404 Not Found when the id is not found.  
    steps to reproduce
    1. Do a request to api/Employees/{id} without providing an id.
    curl --location 'https://wmxrwq14uc.execute-api.us-east-1.amazonaws.com/Prod/api/Employees/' \  
    2. Observe the response code.
    
    Actual: The response code is 200 OK.
    Expected: The response code should be 400 Bad Request with a message informing the user that the id is required.

8. Get Employee by ID returns 500 Internal Server Error when the uuid is not existent.  Should return 404 Not Found with a message informing the user that the id was not found.  
    steps to reproduce
    1. Do a request to api/Employees/{id} with a non existent id.
    curl --location 'https://wmxrwq14uc.execute-api.us-east-1.amazonaws.com/Prod/api/Employees/11111111-1111-1111-1111-111111111111' \  
    2. Observe the response code.
    
    Actual: The response code is 500 Internal Server Error.
    Expected: The response code should be 404 Not Found with a message informing the user that the id was not found.

9. Expritation format from getEmployees and getEmployeeById are different.  Should be the same.  
    steps to reproduce
    1. Do a request to api/Employees and observe the expiration format.
        curl --location 'https://wmxrwq14uc.execute-api.us-east-1.amazonaws.com/Prod/api/Employees' \ 
        look for uuid ab4665d4-20fd-438b-975a-d0228dd197c3 
    2. Do a request to api/Employees/{id} and observe the expiration format.
    curl --location 'https://wmxrwq14uc.execute-api.us-east-1.amazonaws.com/Prod/api/Employees/ab4665d4-20fd-438b-975a-d0228dd197c3' \  
    3. Observe the expiration format.
    
    Actual: The expiration format is different.
    Expected: The expiration format should be the same.


10. Employee Update api allows to update the Salary. part of the required story is to not allow to update the salary.
steps to reproduce
    1. Do a request to api/Employees and update the salary.
    curl --location 'https://wmxrwq14uc.execute-api.us-east-1.amazonaws.com/Prod/api/Employees' \   
    --header 'Content-Type: application/json' \
    --data-raw '{
        "id": "11111111-1111-1111-1111-111111111111",
        "firstName": "test",
        "lastName": "test",
        "dependants": 1,
        "expiration": "2025-12-31",
        "salary": 100
    }'  
    2. Observe the response code.
    
    Actual: The salary is updated.
    Expected: The salary should not be updated.






### Calculations of deductions for data comparison
Benefit cost & net pay table (1–32 dependents)

Dependents	Annual Benefit Cost ($)	Deduction / Paycheck ($)	Net Pay / Paycheck ($)
1	1,500	57.69	1,942.31
2	2,000	76.92	1,923.08
3	2,500	96.15	1,903.85
4	3,000	115.38	1,884.62
5	3,500	134.62	1,865.38
6	4,000	153.85	1,846.15
7	4,500	173.08	1,826.92
8	5,000	192.31	1,807.69
9	5,500	211.54	1,788.46
10	6,000	230.77	1,769.23
11	6,500	250.00	1,750.00
12	7,000	269.23	1,730.77
13	7,500	288.46	1,711.54
14	8,000	307.69	1,692.31
15	8,500	326.92	1,673.08
16	9,000	346.15	1,653.85
17	9,500	365.38	1,634.62
18	10,000	384.62	1,615.38
19	10,500	403.85	1,596.15
20	11,000	423.08	1,576.92
21	11,500	442.31	1,557.69
22	12,000	461.54	1,538.46
23	12,500	480.77	1,519.23
24	13,000	500.00	1,500.00
25	13,500	519.23	1,480.77
26	14,000	538.46	1,461.54
27	14,500	557.69	1,442.31
28	15,000	576.92	1,423.08
29	15,500	596.15	1,403.85
30	16,000	615.38	1,384.62
31	16,500	634.62	1,365.38
32	17,000	653.85	1,346.15