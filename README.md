# Expense Tracker

A full-stack Expense Tracker application built using **Java, Spring Boot, MySQL, HTML, CSS, and JavaScript**. It allows users to manage their daily expenses through a simple and responsive dashboard.

The application follows a layered backend architecture using Spring Boot REST APIs, Spring Data JPA, and DTO-based data transfer.

## Features

- **Add Expenses:** Create new expenses with title, amount, and category.
- **View Expenses:** Retrieve and display all recorded expenses.
- **View Single Expense:** Retrieve expense details using its ID.
- **Update Expenses:** Modify existing expense information.
- **Delete Expenses:** Remove expenses with confirmation.
- **Dashboard Statistics:** View total expenses and transaction count.
- **Form Validation:** Client-side validation using HTML and server-side validation using Jakarta Validation.
- **Exception Handling:** Centralized exception handling with standardized error responses.
- **Notifications:** Display success and error messages for user actions.
- **Persistent Storage:** Store expense records in a MySQL database.

## Tech Stack

### Backend
- Java 21
- Spring Boot 3.5.16
- Spring MVC
- Spring Data JPA
- Hibernate
- Jakarta Bean Validation
- Maven

### Frontend
- HTML5
- CSS3
- JavaScript
- Fetch API

### Database and Tools
- MySQL 8
- MySQL Workbench
- Postman
- IntelliJ IDEA
- Git and GitHub

## Project Architecture

The application follows a layered architecture to maintain separation of concerns.

```text
Browser (HTML, CSS, JavaScript)
              |
              | HTTP Requests (Fetch API)
              |
              v
       ExpenseController
              |
              v
        ExpenseService
              |
              v
      ExpenseRepository
              |
              v
          MySQL DB
```

### Backend Package Structure

```text
src/main/java/com/example/expensetracker/
│
├── controller/
│   └── ExpenseController.java
│
├── service/
│   └── ExpenseService.java
│
├── repository/
│   └── ExpenseRepository.java
│
├── entity/
│   └── Expense.java
│
├── dto/
│   └── ExpenseDTO.java
│
├── exception/
│   ├── ResourceNotFoundException.java
│   ├── ErrorResponse.java
│   └── GlobalExceptionHandler.java
│
└── ExpenseTrackerApplication.java
```

### Frontend Structure

```text
src/main/resources/static/
│
├── index.html
├── style.css
└── app.js
```

## REST API Documentation

Base URL:

```text
http://localhost:8080/api/expenses
```

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/expenses` | Retrieve all expenses |
| GET | `/api/expenses/{id}` | Retrieve expense by ID |
| POST | `/api/expenses` | Create a new expense |
| PUT | `/api/expenses/{id}` | Update an existing expense |
| DELETE | `/api/expenses/{id}` | Delete an expense |

### Sample Request – Create Expense

**POST** `/api/expenses`

```json
{
  "title": "Grocery Shopping",
  "amount": 1500.50,
  "category": "Food"
}
```

### Sample Response

```json
{
  "id": 1,
  "title": "Grocery Shopping",
  "amount": 1500.50,
  "category": "Food"
}
```

### HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | Request successful |
| 204 | Resource deleted successfully |
| 400 | Validation error |
| 404 | Expense not found |
| 500 | Internal server error |

## Database Configuration

Create a MySQL database:

```sql
CREATE DATABASE expense_tracker_db;
```

Configure your database connection in:

`src/main/resources/application.properties`

```properties
spring.application.name=expense-tracker

spring.datasource.url=jdbc:mysql://localhost:3306/expense_tracker_db
spring.datasource.username=root
spring.datasource.password=${DB_PASSWORD}

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
spring.jpa.open-in-view=false
```

Set the `DB_PASSWORD` environment variable to your local MySQL password. Never commit database credentials to GitHub.

## Installation and Setup

### Prerequisites

Make sure you have installed:

- Java Development Kit (JDK) 21
- MySQL Server 8
- IntelliJ IDEA or another Java IDE
- Git

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd expense-tracker
```

### 3. Create the Database

Open MySQL Workbench and execute:

```sql
CREATE DATABASE expense_tracker_db;
```

### 4. Configure Environment Variable

For Windows PowerShell:

```powershell
$env:DB_PASSWORD="your_mysql_password"
```

### 5. Run the Application

Using Maven:

```bash
mvn spring-boot:run
```

Or run `ExpenseTrackerApplication.java` directly from your IDE.

### 6. Open the Application

Visit:

```text
http://localhost:8080/
```

The Expense Tracker dashboard should now be available.

## Validation and Exception Handling

The application implements backend validation using Jakarta Validation annotations.

Examples:

- `@NotBlank` – Ensures the expense title and category are not empty.
- `@NotNull` – Ensures the amount is provided.
- `@Positive` – Ensures the expense amount is greater than zero.

A centralized `@RestControllerAdvice` handles exceptions such as:

- ResourceNotFoundException
- MethodArgumentNotValidException
- General application exceptions

Validation and application errors are returned using a standardized error response structure.

## Testing

The application was manually tested using Postman and the browser.

Testing covered:

- Creating, retrieving, updating, and deleting expenses.
- Retrieving expenses using valid and nonexistent IDs.
- Updating and deleting nonexistent records.
- Invalid input and server-side validation.
- Dashboard statistics after CRUD operations.
- Empty database handling.
- Data persistence after browser refresh.

## Learning Outcomes

Through this project, I gained practical experience with:

- Building RESTful APIs using Spring Boot.
- Implementing CRUD operations with Spring Data JPA.
- Understanding Entity and DTO separation.
- Implementing layered backend architecture.
- Connecting Spring Boot applications with MySQL.
- Handling exceptions and validating incoming requests.
- Integrating frontend JavaScript with backend APIs using Fetch.
- Testing REST APIs using Postman.

## Future Enhancements

- Expense search and category filtering.
- Category-wise expense analytics.
- Date-wise expense tracking.
- Expense visualization using charts.
- User authentication and personal expense management.

## Author

**Bhuvanesh Neve**

Computer Engineering | Java Full-Stack Development

[GitHub Profile](https://github.com/Bhuvi285)

---

*Built as a hands-on project to strengthen practical Java Full-Stack Development skills.*
