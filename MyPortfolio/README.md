# My Portfolio – COMP229 Assignment 3

## How to Run

```bash
cd client
npm run dev
```

This runs both the Express backend (`http://localhost:3000`) and Vite React frontend (`http://localhost:5173`).

## Hardcoded Admin Credentials in MongoDB

- **Email:** `admin@portfolio.com`
- **Password:**`admin123`
- **Role:** `admin`

Regular users can sign up on `/signup` and sign in on `/signin` (role: `user`).
- **Admin** can Create, Read, Update, and Delete Projects, Education/Qualifications, and Contacts.
- **User** can only View/Read.
