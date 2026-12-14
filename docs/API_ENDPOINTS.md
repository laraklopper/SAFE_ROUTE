
| METHOD | ENDPOINT  | DESCRIPTION/PURPOSE | AUTH |
|--------|----------|------|---|
| `POST` | `/auth/login`  | User login  | NONE | 
| `POST` | `/auth/register` | Create a new user |  NONE |
| `PATCH` | `/auth/setRole` | Upgrade the logged-in user to admin/or moderator. Returns a new token and user | JWT (`checkJwtToken`) |
| `PATCH` | `/auth/decline` | Decline the one-time moderator or admin offer. Returns a new token and user | JWT (`checkJwtToken`) |
| `PATCH` | `/auth/clearAdmin` | Remove admin or moderator status from the logged-in user (the offer is not offered again). Returns a new token and user | JWT (`checkJwtToken`) |
| `GET` | `/users/fetchUsers` | Fetch all users (summary fields plus verified alert count) | JWT + admin (`requireAdmin`) |
| `GET` | `/users/me` | Fetch the current user's profile | JWT |
| `GET` | `/users/fetchUser/:id` | Fetch a single user's full profile | JWT + admin (`requireAdmin`) |
| `PATCH` | `/users/editProfile` | Edit the current user's profile (identified by the JWT); only the fields sent are changed | JWT |
| `PATCH` | `/users/editPassword` | Change the current user's password (max 3 attempts per hour) | JWT |
| `DELETE` | `/users/deleteUser/:id` | Delete the current user's profile. The `:id` must match the user in the JWT (403 otherwise). The user's alerts are kept | JWT |

- if admin or moderator offer is cleared or declined provide offer as a notification again after 6 months 