# Indiride — Local Setup and End-to-End Testing Guide

> Recommended: Docker Compose can now start all databases, microservices, API gateway, and frontend together. The manual CMD instructions below remain available for development and debugging.

This guide covers starting every service, testing customer, owner, payment, notification, support, and admin features, and finding test data in MySQL and MongoDB.

## Docker Quick Start — Recommended

Docker Compose now starts MySQL, MongoDB, all application microservices, the Spring Cloud API gateway, and the frontend together.

Requirements:

- Docker Desktop with Linux containers enabled
- Docker Compose v2
- Ports 3000, 8080, 3306, and 27017 available

From the project root:

```cmd
cd /d d:\Indiride\Indiride_Capstone
docker compose up --build
```

To start in the background:

```cmd
docker compose up --build -d
```

Open:

```text
http://localhost:3000
```

API gateway health:

```cmd
curl.exe http://localhost:8080/actuator/health
```

Gateway routes all frontend APIs through port `8080`. Direct service ports remain available only inside Docker; host/browser requests should use the gateway or frontend routes.

Gateway route examples:

```text
Customer:     http://localhost:8080/api/v1/users/**
Owner:        http://localhost:8080/api/v2/users/**
Vehicles:     http://localhost:8080/api/vehicles/**
Search:       http://localhost:8080/api/v1/search
Bookings:     http://localhost:8080/api/v1/bookings/**
Payments:     http://localhost:8080/api/v1/payment-details/**
Wallet:       http://localhost:8080/wallets/**
Notifications:http://localhost:8080/api/v1/notifications/**
Admin:        http://localhost:8080/api/v1/admin/**
```

Test all gateway routes:

```cmd
curl.exe http://localhost:8080/actuator/health
curl.exe http://localhost:8080/api/vehicles
curl.exe http://localhost:8080/api/v1/admin/analytics
```

View running containers:

```cmd
docker compose ps
```

### Fix Host Port Conflicts

The Docker stack requires host ports `3000`, `8080`, `3306`, and `27017`.
Stop Windows services that may already use these ports before starting Compose:

```cmd
net stop PEMHTTPD-x64
net stop MySQL80
net stop MongoDB
```

Run these commands from an elevated Command Prompt if Windows reports access denied.
Do not run `net stop MySQL80` or `net stop MongoDB` if you need the existing Windows databases instead of the Docker databases.

Verify the ports are free:

```cmd
netstat -ano | findstr :3000
netstat -ano | findstr :8080
netstat -ano | findstr :3306
netstat -ano | findstr :27017
```

Verify the Docker containers and application:

```cmd
docker compose ps
curl.exe -I http://localhost:3000
curl.exe http://localhost:8080/actuator/health
curl.exe http://localhost:8080/api/vehicles
```

View combined logs:

```cmd
docker compose logs -f
```

View one service log:

```cmd
docker compose logs -f api-gateway
docker compose logs -f vehicle-service
docker compose logs -f booking-service
```

Stop containers while keeping database volumes:

```cmd
docker compose down
```

Reset all local Docker databases and test data:

```cmd
docker compose down -v
```

Start again after an image or source change:

```cmd
docker compose up --build -d
```

Dockerized direct service URLs are container-only. Browser URLs:

- Frontend: `http://localhost:3000`
- API gateway: `http://localhost:8080`
- Host MySQL: `localhost:3306`
- Host MongoDB: `localhost:27017`

## 1. Manual CMD Prerequisites

Install or verify:

- Windows 10/11
- Java 17 or newer
- Maven
- Node.js and npm
- MySQL 8.0, running as service `MySQL80`
- MongoDB, running on `localhost:27017`
- Google Chrome or Microsoft Edge

Open a Command Prompt in:

```cmd
cd /d d:\Indiride\Indiride_Capstone
```

## 2. Database Credentials

The local MySQL account used by the customer and owner services is configured with:

- Username: `root`
- Password: `root@123`
- Database: `indiride`
- JDBC URL: `jdbc:mysql://localhost:3306/indiride?createDatabaseIfNotExist=true`

MongoDB is configured at:

- Host: `localhost`
- Port: `27017`
- Database: `indiride`

Keep these credentials local. Do not publish them to public repositories or production environments.

## 3. Start MySQL and MongoDB

Open **Command Prompt as Administrator**:

```cmd
net start MySQL80
net start MongoDB
```

If MongoDB's Windows service name differs, use:

```cmd
services.msc
```

Verify MySQL:

```cmd
mysql -h localhost -P 3306 -u root -proot@123 -e "SELECT 1;"
```

Verify MongoDB:

```cmd
mongosh --quiet --eval "db.getMongo().getDB('indiride').runCommand({ping:1})"
```

## 4. Install the Frontend

Open a Command Prompt:

```cmd
cd /d d:\Indiride\Indiride_Capstone\FrontEnd
npm install
```

There is no need to rerun `npm install` if the existing `node_modules` directory is complete.

## 5. Start the Backend Services

Open a separate Command Prompt window for each command below.

### Customer service — port 4000

```cmd
cd /d d:\Indiride\Indiride_Capstone\Backend_Microservice\indiride_customer_registration
mvnw.cmd spring-boot:run
```

### Owner service — port 4200

```cmd
cd /d d:\Indiride\Indiride_Capstone\Backend_Microservice\indiride_owner_registration
mvnw.cmd spring-boot:run
```

### Vehicle/search service — port 8600

```cmd
cd /d d:\Indiride\Indiride_Capstone\Backend_Microservice\Search_Microservice
mvnw.cmd spring-boot:run
```

### Booking service — port 8700

```cmd
cd /d d:\Indiride\Indiride_Capstone\Backend_Microservice\vehiclebooking_microservice
mvnw.cmd spring-boot:run
```

### Payment/history service — port 8750

```cmd
cd /d d:\Indiride\Indiride_Capstone\Backend_Microservice\booking_history_microservice
mvnw.cmd spring-boot:run
```

### Wallet service — port 5050

```cmd
cd /d d:\Indiride\Indiride_Capstone\Backend_Microservice\wallet_microservice
mvn spring-boot:run
```

### Notification service — port 8760

```cmd
cd /d d:\Indiride\Indiride_Capstone\Backend_Microservice\notification_microservice
mvn spring-boot:run
```

### Admin/support service — port 8780

```cmd
cd /d d:\Indiride\Indiride_Capstone\Backend_Microservice\admin_support_microservice
mvn spring-boot:run
```

Wait until each console says the application has started. It can take 10–30 seconds for each Spring Boot service.

## 6. Start the Frontend

Open one more Command Prompt:

```cmd
cd /d d:\Indiride\Indiride_Capstone\FrontEnd
set PORT=3000
npm start
```

Open:

```text
http://localhost:3000
```

## 7. Verify All Ports

Run this in a separate Command Prompt:

```cmd
curl.exe -I http://localhost:3000
curl.exe http://localhost:4000/api/v1/users/customerProfile
curl.exe http://localhost:4200/api/v2/users/ownerProfile
curl.exe http://localhost:8600/api/vehicles
curl.exe http://localhost:8700/api/v1/bookings
curl.exe http://localhost:8750/api/v1/payment-details/generate-payment-id
curl.exe http://localhost:5050/wallets/not-a-real-wallet
curl.exe http://localhost:8760/api/v1/notifications/count/customer/test@test.com
curl.exe http://localhost:8780/api/v1/admin/analytics
```

A `404` or validation response from a profile/count probe is acceptable. The service is running if there is an HTTP response rather than connection failure.

# End-to-End Browser Test

Use a private/incognito window for each role to avoid role/login state from conflicting.

## Test 1 — Public Page

1. Open `http://localhost:3000`.
2. Verify the home page loads.
3. Verify vehicles, about, blogs, contact, and footer navigation.
4. Confirm no blank page or React error appears.

## Test 2 — Register a Customer

1. Open `http://localhost:3000/signup`.
2. Enter unique first name, last name, email, phone number, password, and confirm password.
3. Submit the form.
4. Confirm a successful registration redirects to customer login.

Customer login page:

```text
http://localhost:3000/login
```

After login, confirm:

- Customer header appears.
- Profile page is available under **My Profile**.
- **My Bookings**, **Notifications**, and **Support** navigation is available.

## Test 3 — Register an Owner

1. Open `http://localhost:3000/signupowner`.
2. Register using a unique owner email and matching password fields.
3. Open `http://localhost:3000/loginowner`.
4. Log in with the exact email and password used during registration.
5. Confirm `/ownerhome` opens and the Owner ID field contains the registered email.

## Test 4 — Owner Adds a Vehicle

On the owner home/vehicle form:

1. Choose vehicle type: Car, Bike, or Scooty.
2. Enter brand and model.
3. Enter registration number and year.
4. Enter chassis number.
5. Choose Manual or Automatic.
6. Choose Petrol or Diesel.
7. Enter an hourly price.
8. Enter location exactly as users should search, for example `Bangalore`.
9. Select `List`.
10. Upload at least one image if testing the full UI.
11. Submit **Add Vehicle**.

Confirm:

- Success message appears.
- Open `/ownervehicles` or the Vehicles link.
- Only vehicles owned by the logged-in email should appear.
- Vehicle edit and delete actions work.

Use the exact same location and vehicle type during customer search. Search matching is case-insensitive but location/type must match the stored values.

## Test 5 — Customer Searches for the Vehicle

1. Log in as the customer in a separate browser/incognito window.
2. Open `http://localhost:3000/home`.
3. Enter the exact location used while listing the vehicle.
4. Enter future pickup date and time.
5. Enter future drop-off date and time.
6. Choose the same vehicle type.
7. Click **Find Vehicle**.
8. Confirm the newly added vehicle appears on the matched vehicle page.
9. Test low-to-high and high-to-low sorting.

If no vehicle appears:

- Confirm the owner selected `List`, not `Unlist`.
- Confirm location text matches.
- Confirm vehicle type matches.
- Confirm the vehicle exists through `http://localhost:8600/api/vehicles`.

## Test 6 — Create a Booking

1. On matched vehicles, click **BOOK**.
2. Confirm vehicle details are present.
3. Enter pickup and drop-off dates/times.
4. Confirm duration is at least 30 minutes and drop-off is after pickup.
5. Confirm total and final amounts calculate correctly.
6. Submit the booking.
7. Confirm payment page opens.

## Test 7 — Wallet and Payment

On the payment page:

1. Click **Pay Now**.
2. Create a wallet.
3. Enter a name and initial balance greater than the amount displayed.
4. Create the wallet.
5. Click **Get Wallet** using the generated wallet ID if required.
6. Deduct the displayed rental amount.
7. Confirm payment successful message appears.
8. Confirm payment details and view-booking page appear.

Wallet APIs:

- Create: `POST http://localhost:5050/wallets`
- Read: `GET http://localhost:5050/wallets/{walletId}`
- Add: `PUT http://localhost:5050/wallets/{walletId}/add`
- Deduct: `PUT http://localhost:5050/wallets/{walletId}/deduct`

## Test 8 — Owner Processes the Booking

In the owner browser:

1. Open **Booking Requests**.
2. Confirm the new pending booking appears.
3. Click **Accept**.
4. Confirm status changes to `CONFIRMED`.
5. Click **Start rental**.
6. Confirm status changes to `ACTIVE`.
7. Click **Complete**.
8. Confirm status changes to `COMPLETED`.

Test rejection/cancellation separately:

- **Reject** changes status to `REJECTED`.
- **Cancel** changes status to `CANCELLED`.
- Customer cancellation is available from **My Bookings** while a booking is pending or confirmed.

## Test 9 — Notifications

Open notifications for customer and owner.

Confirm a notification appears after:

- Booking submission.
- Booking acceptance/rejection/cancellation.
- Booking activation/completion.
- Mark read updates the notification record.

## Test 10 — Payment History

Customer:

1. Open **My Bookings**.
2. Confirm booking status and amount are displayed.

Payment service:

```cmd
curl.exe http://localhost:8750/api/v1/payment-details/booking-history/{customerEmail}
```

Replace `{customerEmail}` with the actual URL-encoded email if testing the API directly.

## Test 11 — Support Tickets

Customer:

1. Log in as customer.
2. Open **Support**.
3. Enter subject, category, and description.
4. Submit the ticket.

Admin:

1. Open `http://localhost:3000/admin-login`.
2. Login:
   - Email: `admin@indiride.com`
   - Password: `admin123`
3. Confirm support ticket appears.
4. Click **Resolve**.
5. Confirm status changes to `RESOLVED`.

## Test 12 — Admin Analytics and Booking Tracking

Open `http://localhost:3000/admin` after admin login.

Confirm the dashboard shows:

- Vehicle count
- Booking count
- Payment count
- Revenue
- Open support ticket count
- Total support tickets
- Booking tracking table
- Support ticket management table

# API Smoke Tests

Customer registration:

```cmd
curl.exe -X POST http://localhost:4000/api/v1/users/customerRegister -H "Content-Type: application/json" -d "{\"firstName\":\"Test\",\"lastName\":\"Customer\",\"emailId\":\"customer1@test.local\",\"password\":\"Password123\",\"phNo\":\"9999999999\"}"
```

Owner registration:

```cmd
curl.exe -X POST http://localhost:4200/api/v2/users/ownerregister -H "Content-Type: application/json" -d "{\"firstName\":\"Test\",\"lastName\":\"Owner\",\"emailId\":\"owner1@test.local\",\"password\":\"Password123\",\"conPass\":\"Password123\",\"phNo\":\"8888888888\"}"
```

Create a vehicle:

```cmd
curl.exe -X POST http://localhost:8600/api/vehicles -H "Content-Type: application/json" -d "{\"vehicleType\":\"Scooty\",\"vehicleBrand\":\"TestBrand\",\"vehicleModel\":\"TestModel\",\"location\":\"Bangalore\",\"listunlistv\":\"List\",\"ownerId\":\"owner1@test.local\",\"vehicleCode\":\"TEST001\",\"pricePerHour\":\"75\",\"images\":[]}"
```

Search:

```cmd
curl.exe -X POST http://localhost:8600/api/v1/search -H "Content-Type: application/json" -d "{\"pickupLocation\":\"Bangalore\",\"vehicleType\":\"Scooty\",\"pickupDate\":\"2099-01-01\",\"pickupTime\":\"10:00\",\"dropoffDate\":\"2099-01-01\",\"dropoffTime\":\"12:00\"}"
```

Create a wallet:

```cmd
curl.exe -X POST http://localhost:5050/wallets -H "Content-Type: application/json" -d "{\"name\":\"Test Wallet\",\"balance\":1000}"
```

Save the returned wallet `id`, then test deduction:

```cmd
curl.exe -X PUT http://localhost:5050/wallets/{walletId}/deduct -H "Content-Type: application/json" -d "{\"balance\":150}"
```

# Viewing Data in MySQL

Open MySQL Workbench or run:

```cmd
mysql -h localhost -P 3306 -u root -proot@123
```

Then execute:

```sql
USE indiride;
SHOW TABLES;
SELECT * FROM customer;
SELECT * FROM owner;
```

If table names differ after Hibernate creates them, use:

```sql
SHOW TABLES;
```

Customer and owner registrations are persisted permanently in MySQL until manually deleted or the database is dropped.

# Viewing Data in MongoDB

Open Mongo shell:

```cmd
mongosh "mongodb://localhost:27017/indiride"
```

Useful commands:

```javascript
show collections

db.vehicles.find().pretty()
db.Booking.find().pretty()
db.PaymentDetails.find().pretty()
db.wallets.find().pretty()
db.notifications.find().pretty()
db.support_tickets.find().pretty()
```

MongoDB data is persistent across application restarts. It remains after stopping and restarting services.

# Docker Database Data and Test Data

Docker Compose stores MySQL and MongoDB in named volumes:

```text
indiride_capstone_indiride-mysql-data
indiride_capstone_indiride-mongo-data
```

Names may include the project directory prefix. List them with:

```cmd
docker volume ls | findstr indiride
```

Docker data persists across `docker compose down` and normal container restarts. It is separate from the earlier Windows host MySQL/MongoDB test data.

Connect to Docker MySQL:

```cmd
docker exec -it indiride-mysql mysql -uroot -proot@123
```

Connect to Docker MongoDB:

```cmd
docker exec -it indiride-mongodb mongosh mongodb://localhost:27017/indiride
```

When testing through Docker, new users and vehicles appear in these Docker volumes and remain visible after restarting containers.

# Dummy and Test Data

Test data created while validating the application remains in the local databases. This includes:

- Test customer and owner accounts in MySQL `customer` and `owner` tables.
- Test vehicles in MongoDB `vehicles`.
- Test bookings in MongoDB `Booking`.
- Test payment records in MongoDB `PaymentDetails`.
- Test wallets in MongoDB `wallets`.
- Test notifications in MongoDB `notifications`.
- Test support tickets in MongoDB `support_tickets`.

The dummy accounts, vehicles, and test records do not disappear when the application restarts. They will appear in the database and in relevant admin/owner pages.

## Optional: Remove Test Data

Only remove test data after local testing is complete.

MySQL cleanup example:

```sql
USE indiride;
DELETE FROM customer WHERE email_id LIKE '%test%' OR email_id LIKE '%debug%' OR email_id LIKE '%final%';
DELETE FROM owner WHERE email_id LIKE '%test%' OR email_id LIKE '%debug%' OR email_id LIKE '%final%';
```

The actual MySQL column and table names may vary from Hibernate conventions. Verify them with:

```sql
DESCRIBE customer;
DESCRIBE owner;
```

MongoDB cleanup example:

```javascript
use indiride

db.vehicles.deleteMany({ ownerId: /test|debug|final/i })
db.Booking.deleteMany({ userId: /test|debug|final/i })
db.PaymentDetails.deleteMany({ customerId: /test|debug|final/i })
db.wallets.deleteMany({ name: /test/i })
db.notifications.deleteMany({ recipientId: /test|debug|final/i })
db.support_tickets.deleteMany({ customerId: /test|debug|final/i })
```

Do not clean production databases using these commands.

# Stopping the Application

Stop each Java and npm window by pressing `Ctrl+C`.

Optional Windows database shutdown:

```cmd
net stop MongoDB
net stop MySQL80
```

# Troubleshooting

## Owner login fails

- Confirm the owner registration completed successfully.
- Use the exact email and password registered.
- Restart owner service after changing source or properties.
- Verify `http://localhost:4200/api/v2/users/ownerlogin` responds.

## Search shows no results

- The location must match the vehicle location.
- The vehicle type must match.
- The vehicle must be stored with `listunlistv = "List"`.
- Call `GET http://localhost:8600/api/vehicles` to verify the vehicle exists.
- Confirm port `8600` is running.

## Payment fails

- Create a wallet and give it a balance greater than the rental amount.
- Confirm port `5050` is running.
- Use the wallet ID returned at creation.

## CORS or blocked request error

- Use `http://localhost:3000` rather than `127.0.0.1:3000`.
- Restart the service that reports CORS failure.
- Confirm the browser has no stale frontend process running on another port.

## Port already in use

Find which process owns a port:

```cmd
netstat -ano | findstr :8600
```

Stop the specific process only after identifying it:

```cmd
tasklist | findstr <PID>
taskkill /PID <PID> /F
```

Replace `<PID>` with the process ID from `netstat`.

## Database connection fails

- Confirm MySQL80 is running.
- Confirm password `root@123` is the current local MySQL root password.
- Confirm MongoDB is running on port `27017`.
