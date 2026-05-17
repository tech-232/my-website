# TechRod API Documentation

## Base URL
```
https://api.techrod.com/api/v1
Development: http://localhost:5000/api/v1
```

## Authentication

All authenticated endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## Response Format

### Success Response
```json
{
  "data": {},
  "message": "Success"
}
```

### Error Response
```json
{
  "error": "Error message",
  "statusCode": 400
}
```

---

## Authentication Endpoints

### Register
- **Endpoint:** `POST /auth/register`
- **Authentication:** None
- **Body:**
  ```json
  {
    "email": "user@example.com",
    "password": "secure_password",
    "fullName": "John Doe",
    "phoneNumber": "+1234567890",
    "accountType": "client"
  }
  ```
- **Response:** User object + JWT token

### Login
- **Endpoint:** `POST /auth/login`
- **Authentication:** None
- **Body:**
  ```json
  {
    "email": "user@example.com",
    "password": "password"
  }
  ```
- **Response:** User object + JWT token

### Logout
- **Endpoint:** `POST /auth/logout`
- **Authentication:** Required

---

## Service Endpoints

### Get All Services
- **Endpoint:** `GET /services`
- **Query Parameters:** `categoryId` (optional)
- **Response:** Array of services

### Get Service by ID
- **Endpoint:** `GET /services/:id`
- **Response:** Service object

### Get All Categories
- **Endpoint:** `GET /services/categories/all`
- **Response:** Array of categories

---

## Order Endpoints

### Create Order
- **Endpoint:** `POST /orders`
- **Authentication:** Required
- **Body:**
  ```json
  {
    "serviceId": "service-uuid",
    "deviceType": "Samsung Galaxy S21",
    "deviceModel": "SM-G991B",
    "imei": "123456789012345",
    "notes": "Additional notes",
    "attachments": []
  }
  ```
- **Response:** Order object with tracking code

### Get User Orders
- **Endpoint:** `GET /orders`
- **Authentication:** Required
- **Query Parameters:** `status`, `limit`, `offset`
- **Response:** Array of orders

### Get Order by ID
- **Endpoint:** `GET /orders/:id`
- **Authentication:** Required
- **Response:** Order object with details

### Cancel Order
- **Endpoint:** `POST /orders/:id/cancel`
- **Authentication:** Required
- **Response:** Updated order

### Track Order
- **Endpoint:** `GET /orders/:id/track`
- **Authentication:** Required
- **Response:** Order status and tracking updates

---

## Wallet Endpoints

### Get Wallet Balance
- **Endpoint:** `GET /wallet/balance`
- **Authentication:** Required
- **Response:**
  ```json
  {
    "balance": 500.00,
    "totalDeposited": 1000.00,
    "totalSpent": 500.00
  }
  ```

### Deposit Funds
- **Endpoint:** `POST /wallet/deposit`
- **Authentication:** Required
- **Body:**
  ```json
  {
    "amount": 100.00,
    "paymentMethod": "crypto"
  }
  ```
- **Response:** Transaction object

### Get Transaction History
- **Endpoint:** `GET /wallet/transactions`
- **Authentication:** Required
- **Query Parameters:** `limit`, `offset`
- **Response:** Array of transactions

---

## Payment Endpoints

### Initiate Payment
- **Endpoint:** `POST /payments/initiate`
- **Authentication:** Required
- **Body:**
  ```json
  {
    "orderId": "order-uuid",
    "amount": 50.00,
    "method": "crypto"
  }
  ```
- **Response:** Payment object

### Verify Payment
- **Endpoint:** `POST /payments/verify`
- **Authentication:** Required
- **Body:**
  ```json
  {
    "paymentId": "payment-uuid",
    "transactionId": "blockchain-tx-id"
  }
  ```
- **Response:** Verification status

### Crypto Payment (Binance)
- **Endpoint:** `POST /payments/crypto/binance`
- **Authentication:** Required
- **Body:**
  ```json
  {
    "amount": 100.00
  }
  ```
- **Response:** Binance payment URI

### Bank Transfer
- **Endpoint:** `POST /payments/bank/initiate`
- **Authentication:** Required
- **Body:**
  ```json
  {
    "amount": 100.00,
    "accountNumber": "optional"
  }
  ```
- **Response:** Bank details

### Mobile Money
- **Endpoint:** `POST /payments/mobile-money/initiate`
- **Authentication:** Required
- **Body:**
  ```json
  {
    "amount": 100.00,
    "phoneNumber": "255..."
  }
  ```
- **Response:** Payment reference

---

## Ticket Endpoints

### Create Ticket
- **Endpoint:** `POST /tickets`
- **Authentication:** Required
- **Body:**
  ```json
  {
    "title": "Issue title",
    "description": "Detailed description",
    "category": "technical",
    "priority": "high"
  }
  ```
- **Response:** Ticket object

### Get User Tickets
- **Endpoint:** `GET /tickets`
- **Authentication:** Required
- **Response:** Array of tickets

### Get Ticket by ID
- **Endpoint:** `GET /tickets/:id`
- **Authentication:** Required
- **Response:** Ticket with responses

### Add Response
- **Endpoint:** `POST /tickets/:id/response`
- **Authentication:** Required
- **Body:**
  ```json
  {
    "message": "Response message"
  }
  ```
- **Response:** Response object

---

## Admin Endpoints

### Admin Login
- **Endpoint:** `POST /admin/login`
- **Authentication:** None
- **Body:**
  ```json
  {
    "username": "Techrod",
    "password": "James2002"
  }
  ```
- **Response:** Admin JWT token

### Get Dashboard Stats
- **Endpoint:** `GET /admin/dashboard/stats`
- **Authentication:** Required (Admin)
- **Response:** Dashboard statistics

### Get All Users
- **Endpoint:** `GET /admin/users`
- **Authentication:** Required (Admin)
- **Response:** Array of all users

### Get All Orders
- **Endpoint:** `GET /admin/orders`
- **Authentication:** Required (Admin)
- **Response:** Array of all orders

### Approve Payment
- **Endpoint:** `POST /admin/payments/:id/approve`
- **Authentication:** Required (Admin)
- **Response:** Updated payment

### Get Fraud Alerts
- **Endpoint:** `GET /admin/fraud-alerts`
- **Authentication:** Required (Admin)
- **Response:** Array of suspicious activities

### Get Audit Logs
- **Endpoint:** `GET /admin/audit-logs`
- **Authentication:** Required (Admin)
- **Response:** Array of audit logs

---

## Error Codes

| Code | Message | Description |
|------|---------|-------------|
| 400 | Bad Request | Invalid parameters or validation error |
| 401 | Unauthorized | Missing or invalid authentication token |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource not found |
| 429 | Too Many Requests | Rate limit exceeded |
| 500 | Server Error | Internal server error |

---

## Rate Limiting

- **Limit:** 100 requests per 15 minutes per IP
- **Headers:** Include `X-RateLimit-*` in response headers

---

## Webhook Events

(To be implemented)

- `order.created`
- `order.completed`
- `payment.completed`
- `ticket.created`

---

## Testing

Use the provided Postman collection or cURL examples:

```bash
# Register
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "test123456",
    "fullName": "Test User"
  }'

# Login
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "test123456"
  }'

# Get Services (with token)
curl -X GET http://localhost:5000/api/v1/services \
  -H "Authorization: Bearer YOUR_TOKEN"
```
