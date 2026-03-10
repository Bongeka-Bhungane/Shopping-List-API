# Shopping List API

A REST API built with **Node.js and TypeScript** that allows users to manage a shopping list.

## Features

- Add shopping list items
- View all items
- View a single item
- Update item details
- Delete items

## Tech Stack

- Node.js
- TypeScript
- HTTP module

## Running the Project

Install dependencies:
```
npm install
```
Run development server:
```
npm run dev
```
Server runs on:
```
http://localhost:3000
```
## API Endpoints

| Method | Endpoint | Description |
|------|------|------|
| POST | /items | Create new item |
| GET | /items | Get all items |
| GET | /items/:id | Get item by ID |
| PUT | /items/:id | Update item |
| DELETE | /items/:id | Delete item |

## Example Item

```json
{
"id": "uuid",
"name": "Milk",
"quantity": "2L",
"purchased": false
}
```

## Testing

Use Postman/Thunder Client to test all endpoints by sending HTTP requests.
```
POST /items
GET /items
GET /items/:id
PUT /items/:id
DELETE /items/:id
---
```
## Possible Improvements

- Add database storage
- Add PATCH endpoint
- Add authentication
- Add unit tests
