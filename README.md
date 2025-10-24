# 🗓 Calendar App

A **full-stack calendar application** built with **Spring Boot**, **React + Vite**, and **MySQL**, fully containerized with **Docker**.  
Manage your events easily: create, edit, view, and delete them right from the calendar interface.

---

## Features

-  View events in **week** or **month** view using a drag-and-drop interface.
-  **Create events** by selecting a time slot.
- ️ **Edit events** and update details: title, description, date/time, location.
-  **Delete events** using the "Delete Event" button in the edit form.
-  Events support the following fields:
    - Title
    - Description
    - Start & End Date/Time
    - Location

---

##  Tech Stack

- **Backend**: Java 17, Spring Boot, Spring Data JPA, MySQL
- **Frontend**: React 18, Vite, react-big-calendar
- **Database**: MySQL 8
- **Containerization**: Docker & Docker Compose

---


## Getting Started

### Requirements

- Docker & Docker Compose
- Git

### Run the project

1. Clone the repository:

```bash
git clone 
cd calendar-starter
Build and start the services:

bash
Copy code
docker-compose up --build
```
Open the app in your browser:

Frontend: http://localhost:5173

Backend API: http://localhost:8080

Database: MySQL on localhost:3306

User: calendar

Password: calendar

## Usage
Click and drag on the calendar to create new events.

Click on an event to edit or delete it.

All changes are saved automatically to the MySQL database.

🔗 API Endpoints
Method	Endpoint	Description
GET	/events	Get all events

GET	/events/{id}	Get event by ID

POST	/events	Create new event

PUT	/events/{id}	Update an existing event

DELETE	/events/{id}	Delete an event


