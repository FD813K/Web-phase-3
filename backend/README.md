# CoursePortal backend

## Configure MongoDB Atlas

From the project root, copy `backend/.env.example` to `backend/.env`. Replace
the URI placeholders with the Atlas username, cluster address, and
URL-encoded database-user password. Set `JWT_SECRET` to a unique random value
of at least 32 characters. Keep `backend/.env` local; it is ignored by Git.
The database user should have `readWrite` access to the `marketplace` database,
and Atlas must allow connections from your current IP address.

## Run locally

Install dependencies from the project root:

```powershell
npm run install:all
```

In separate terminals, start the backend and frontend:

```powershell
npm run backend
npm run dev
```

The backend connects to MongoDB before listening on port 5000. Check
`http://localhost:5000/api/health` for the database connection status. The
frontend uses `http://localhost:5000` by default; override it with
`VITE_API_BASE_URL` in `frontend/.env`.

Product listing and lookup are public. Creating a product requires a JWT;
updating or deleting a product is limited to its owner (admins may manage all
products). User registration and login are available under `/api/users`.
Passwords are stored as bcrypt hashes. Existing scrypt password hashes are
upgraded to bcrypt after a successful login. `PATCH /api/users/account`
requires a JWT and the current email and password.

Login returns a single JWT that expires after one hour. Send it as
`Authorization: Bearer <token>` to protected endpoints. The frontend keeps the
token in memory only, so reloading the page signs the user out. Customer orders
and complaints, and shareholder investments, are associated with their owner;
admins and shareholders must be assigned their respective roles by a trusted
database administrator.

The simplified customer page submits an order with a typed product name,
quantity, and shipping address; the product does not need to exist in the
product catalog. Orders can be reviewed, updated, or cancelled using:

- `POST /api/orders`, `GET /api/orders`, `PATCH /api/orders/:orderNumber`, and
  `DELETE /api/orders/:orderNumber`

Other customer-related API endpoints remain available:

- `POST /api/customer/complaints` and `GET /api/customer/complaints/:complaintId`
- `POST /api/complaints`, `GET /api/complaints`, and `PATCH /api/complaints/:complaintId`
- `POST /api/contact`

The shareholder forms use `POST`, `GET`, `PATCH`, and `DELETE` under
`/api/shareholder/investments`, plus `GET /api/shareholder/dividends`. The
current UI has no dividend-creation form, so the review page displays only
dividend records already present in MongoDB.

Customer order operations require a customer account. Customer complaint
submissions are authenticated; public complaint submission and status tracking
remain available. Complaint management requires an admin account. Shareholder
investment and dividend endpoints require a shareholder account. Contact
messages and public product reads remain available without authentication.
Order-list responses omit the shipping address; shipping addresses are stored
only with orders, not in the customer-account record.
