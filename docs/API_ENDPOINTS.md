# API ENDPOINT PLAN

## API PROCESS

| **CLIENT** |--*Request*->| **API** | --Request--> |**SERVER**|

| **CLIENT** |<--*Response*-| **API** | <--*Response*-- |**SERVER**|

## TABLE OF CONTENTS
1. [OVERVIEW](#1-overview)
    [1.1. ROUTERS](#11-routers)
2. [APPLICATION API SUMMARY](#2-application-api-summary)
3. 

## 1. OVERVIEW

An API acts as an interface between a client and a server, allowing them to communicate and exchange data. API integration helps connect different systems, automate tasks, share data, and extend application functionality.
An `API` call is a request by a software application to access data or any other service from another application or any other server.
The term `API` can refer to many types of services, and developers have many choices for how their *`APIs`* are architected and what protocols and standards they use.

**REST API's**

`REST  APIs` use `JSON` (most common), `XML`, `HTML`, or plain text format. `REST APIs` are the most common APIs used across the web today. `HTTP` is an application-layer protocol for fetching resources such as `HTML` . REST is used for building APIs because it provides a simple, scalable, and standard way for applications to communicate over a network.
Uses standard HTTP operations such as GET, POST, PUT, PATCH, and DELETE to work with resources.

| **HTTP VERB** | **CRUD OPERATION** | **DESCRIPTION** |
|--------|-------|------|
| `POST` | *CREATE* | Used to submit data about a specific entity to the server |
| `GET` | *READ* | Used to fetch information from the database |
| `PUT` | *UPDATE* | Full replacement update of a resource on the database |
| `PATCH` | *UPDATE* | Partial update of a resource on the database |
| `DELETE` | *DELETE* | Deletes a specific resource |


### 1.1. ROUTERS

A *`router`* object is an instance of middleware and routes. The top-level express object has a Router() method that creates a new router object. 

```js
const express = require('express');//Express framework for building web applications
const router = express.Router();// Create Express router instance

module.exports = router;// Export the router to be used in other parts of the application
```

|**ROUTER:**| **MOUNTED AT**|
|------|----------|
|*[authRoutes.js](../server/routes/authRoutes.js)*| /auth |
|*[userRoutes.js](../server/routes/userRoutes.js)*|/users|
|*[alertRoutes.js](../server/routes/alertRoutes.js)*|/alerts|
|*[tripRoutes.js](../server/routes/tripRoutes.js)*|/trips|
## 2. APPLICATION API SUMMARY

| METHOD | ENDPOINT  | DESCRIPTION/PURPOSE | AUTH |
|--------|----------|------|---|
| `POST` | `/auth/login`  | User login  | PUBLIC | NONE | 
| `POST` | `/auth/register` | Create a new user | PUBLIC |  NONE |
| `PATCH` | `/auth/setAdmin` | Upgrade the logged-in user to admin (OWNER, 21+, minimum account age). Returns a new token and user |(LOGGED IN) NON ADMIN/MODERATOR USER | JWT (`checkJwtToken`) |
| `PATCH` | `/auth/decline` | Decline the admin or moderator offer. Returns a new token and user | (LOGGED IN) NON ADMIN/MODERATOR USER| JWT (`checkJwtToken`) |
| `PATCH` | `/auth/clearAdmin` | Remove admin or moderator status from the logged-in user (if admin or moderator offer is cleared or declined provide offer as a notification again after 6 months ). Returns a new token and user | (LOGGED IN) NON ADMIN/MODERATOR USER | JWT (`checkJwtToken`) |
| `GET` | `/users/fetchUsers` | Fetch all users (summary fields plus verified alert count) | JWT + admin (`requireAdmin`) |
| `GET` | `/users/me` | Fetch the current user's profile | JWT |
| `GET` | `/users/fetchUser/:id` | Fetch a single user's full profile | JWT + admin (`requireAdmin`) |
| `PATCH` | `/users/editProfile` | Edit the current user's profile (identified by the JWT); only the fields sent are changed | JWT |
| `PATCH` | `/users/editPassword` | Change the current user's password (max 3 attempts per hour) | JWT |
| `DELETE` | `/users/deleteUser/:id` | Delete the current user's profile. The `:id` must match the user in the JWT (403 otherwise). The user's alerts are kept | JWT |
| `GET` | `/alerts/fetchIncidents` | fetch verified incidents (add `?live=true` for only incidents that have not expired) | *(LOGGED IN)* USERS |JWT |
|`GET` | `/alerts/fetchIncidents/:id` | fetch a single incident| *(LOGGED IN)* USERS | JWT |
|`GET`  | `/alerts/fetchPending`  | fetch pending unverified incidents | *(LOGGED IN)*ADMIN + MODERATOR | JWT |
|`POST` | `/alerts/addIncident` | add new incident/alert | *(LOGGED IN)* USERS |JWT|
|`PATCH`| `/alerts/verify/:id` | admin or moderator review of an alert/incident. body: `{ status }` = verified (default), resolved or dismissed | *(LOGGED IN)* ADMIN + MODERATOR |JWT |
|`PATCH`| `/alerts/updateAlert/:id` | edit an incident's details; only the fields sent are changed. body: `{ anonymous, category, description, date, latitude, longitude, address: { city, province } }` | *(LOGGED IN)* ADMIN + MODERATOR |JWT |
|`PATCH` | `/alerts/confirm/:id` |Confirm a verified alert (once per user, not your own alert). |*(LOGGED IN)* USER|JWT|
| `PATCH` | `/alerts/unconfirm/:id` |Remove your own confirmation from an alert.| *(LOGGED IN)* USER |JWT|
| `DELETE` | `/alerts/delete/:id` | delete an incident(alert)|*(LOGGED IN)* ADMIN + MODERATOR | JWT |
|`POST` | `/trips/addTrip` | add a new trip/route for the logged-in user | *(LOGGED IN)* USERS | JWT |


## 3. AUTHENTICATION ROUTES

| METHOD | ENDPOINT  | DESCRIPTION/PURPOSE | ACCESS | AUTH |
|--------|----------|------|---|---|
| `POST` | `/auth/login`  | User login  | PUBLIC | NONE | 
| `POST` | `/auth/register` | Create a new user | PUBLIC |  NONE |
| `PATCH` | `/auth/setAdmin` | Upgrade the logged-in user to admin (OWNER, 21+, minimum account age). Returns a new token and user |(LOGGED IN) NON ADMIN/MODERATOR USER | JWT (`checkJwtToken`) |
| `PATCH` | `/auth/decline` | Decline the admin or moderator offer. Returns a new token and user | (LOGGED IN) NON ADMIN/MODERATOR USER| JWT (`checkJwtToken`) |
| `PATCH` | `/auth/clearAdmin` | Remove admin or moderator status from the logged-in user (if admin or moderator offer is cleared or declined provide offer as a notification again after 6 months ). Returns a new token and user | (LOGGED IN) NON ADMIN/MODERATOR USER | JWT (`checkJwtToken`) |

## 4. USER ROUTES

| METHOD | ENDPOINT  | DESCRIPTION/PURPOSE | AUTH |
|--------|----------|------|---|
| `GET` | `/users/fetchUsers` | Fetch all users (summary fields plus verified alert count) | JWT + admin (`requireAdmin`) |
| `GET` | `/users/me` | Fetch the current user's profile | JWT |
| `GET` | `/users/fetchUser/:id` | Fetch a single user's full profile | JWT + admin (`requireAdmin`) |
| `PATCH` | `/users/editProfile` | Edit the current user's profile (identified by the JWT); only the fields sent are changed | JWT |
| `PATCH` | `/users/editPassword` | Change the current user's password (max 3 attempts per hour) | JWT |
| `DELETE` | `/users/deleteUser/:id` | Delete the current user's profile. The `:id` must match the user in the JWT (403 otherwise). The user's alerts are kept | JWT |

## 5. ALERT ROUTES

Routes relating to incidents/alerts reported by users and confirmed by admin/moderator users.

| METHOD | ENDPOINT  | DESCRIPTION/PURPOSE | ACCESS | AUTH |
|--------|----------|------|---|---|
| `GET` | `/alerts/fetchIncidents` | fetch verified incidents (add `?live=true` for only incidents that have not expired) | *(LOGGED IN)* USERS |JWT |
|`GET` | `/alerts/fetchIncidents/:id` | fetch a single incident| *(LOGGED IN)* USERS | JWT |
|`GET`  | `/alerts/fetchPending`  | fetch pending unverified incidents | *(LOGGED IN)*ADMIN + MODERATOR | JWT |
|`POST` | `/alerts/addIncident` | add new incident/alert | *(LOGGED IN)* USERS |JWT|
|`PATCH`| `/alerts/verify/:id` | admin or moderator review of an alert/incident. body: `{ status }` = verified (default), resolved or dismissed | *(LOGGED IN)* ADMIN + MODERATOR |JWT |
|`PATCH`| `/alerts/updateAlert/:id` | edit an incident's details; only the fields sent are changed. body: `{ anonymous, category, description, date, latitude, longitude, address: { city, province } }` | *(LOGGED IN)* ADMIN + MODERATOR |JWT |
|`PATCH` | `/alerts/confirm/:id` |Confirm a verified alert (once per user, not your own alert). |*(LOGGED IN)* USER|JWT|
| `PATCH` | `/alerts/unconfirm/:id` |Remove your own confirmation from an alert.| *(LOGGED IN)* USER |JWT|
| `DELETE` | `/alerts/delete/:id` | delete an incident(alert)|*(LOGGED IN)* ADMIN + MODERATOR | JWT |