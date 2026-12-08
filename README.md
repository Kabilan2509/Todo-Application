# Full-Stack Todo Application

A full-stack Todo management web application built with **Spring Boot**, **PostgreSQL**, **Spring Security (JWT)**, and a lightweight **HTML/CSS/JavaScript** frontend.

---

## Tech Stack

### Backend
* **Java 25** & **Spring Boot 4**
* **Spring Web MVC** (RESTful APIs)
* **Spring Data JPA / Hibernate**
* **PostgreSQL** (Primary database)
* **Spring Security & JWT (`jjwt`)** with **BCrypt** password hashing
* **Springdoc OpenAPI (Swagger UI)** for API documentation
* **Lombok** & **Jakarta Validation**

### Frontend
* **HTML5**, **CSS3**, **Vanilla JavaScript (Fetch API)**
* `localStorage` for JWT token persistence

---

## Project Structure

```text
Backend_Learning/
├── Backend/                 # Spring Boot REST API
│   ├── src/main/java/...    # Controllers, Services, Repositories, Models, Security, JWT
│   ├── src/main/resources/  # application.properties
│   └── pom.xml
└── Frontend/                # Client UI
    ├── login.html
    ├── register.html
    ├── todos.html
    ├── script.js
    └── style.css
```

---

## API Endpoints

### Authentication (`/auth`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/register` | Register a new user (`email`, `password`) | No |
| `POST` | `/auth/login` | Authenticate user and receive JWT token | No |

### Todos (`/todo`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/todo/get` | Get all todos | Yes (`Bearer <token>`) |
| `GET` | `/todo/{id}` | Get a todo by ID | Yes (`Bearer <token>`) |
| `GET` | `/todo/page?page=0&size=10` | Get paginated todos | Yes (`Bearer <token>`) |
| `POST` | `/todo/create` | Create a new todo | Yes (`Bearer <token>`) |
| `PUT` | `/todo/update` | Update an existing todo | Yes (`Bearer <token>`) |
| `DELETE` | `/todo/{id}` | Delete a todo by ID | Yes (`Bearer <token>`) |

---

## Getting Started

### Prerequisites
* **Java 25+**
* **PostgreSQL** (running locally with a database named `todo`)
* **Maven** (or use the included `./mvnw` wrapper)

### 1. Clone the Repository
```bash
git clone https://github.com/Kabilan2509/Todo-Application.git
cd Todo-Application
```

### 2. Configure Environment Variables
Create a `.env` file inside `Backend/` (`Backend/.env`):

```env
SERVER_PORT=3000

DB_URL=jdbc:postgresql://localhost:5432/todo
DB_USERNAME=postgres
DB_PASSWORD=your_postgres_password

SECURITY_USER=admin
SECURITY_PASSWORD=your_security_password

JWT_SECRET=your-super-secret-key-that-is-at-least-32-chars-long
```

### 3. Run the Backend
```bash
cd Backend
./mvnw spring-boot:run
```
*(On Windows PowerShell, use `.\mvnw.cmd spring-boot:run`.)*

The backend will start on `http://localhost:3000`.  
Swagger UI is available at `http://localhost:3000/swagger-ui.html`.

### 4. Run the Frontend
Serve the `Frontend/` folder using **VS Code Live Server** (open `register.html` → *Open with Live Server*) or Python:
```bash
cd Frontend
python -m http.server 5500
```
Then open `http://localhost:5500/register.html` in your browser.