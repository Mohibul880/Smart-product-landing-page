# Landing Page Pro Fullstack

বাংলা ফ্রেন্ডলি একটি full-stack landing page project।

## কী আছে
- React + Vite frontend
- Express backend
- JSON file database (আলাদা MongoDB লাগবে না)
- Product landing page
- Order form
- Admin login
- Order management dashboard
- Status update
- Delete order
- CSV export
- Production build serve করার ব্যবস্থা

## ডিফল্ট অ্যাডমিন লগইন
- Username: `admin`
- Password: `123456`

## লোকাল রান
রুট ফোল্ডার থেকে:

```bash
npm run install-all
```

তারপর দুইটা টার্মিনাল ব্যবহার করুন।

### Terminal 1
```bash
cd server
npm run dev
```

### Terminal 2
```bash
cd client
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

## Production build
```bash
cd client
npm run build
```

তারপর:
```bash
cd ../server
npm start
```

এতে backend frontend build-ও serve করবে।

## Environment file
`server/.env`:

```env
PORT=5000
JWT_SECRET=change_this_secret_in_production
ADMIN_USERNAME=admin
ADMIN_PASSWORD=123456
CLIENT_URL=http://localhost:5173
```

## Hosting note
এই প্রজেক্টটি Node.js hosting-এ deploy করার জন্য উপযুক্ত। Shared hosting-এ সবসময় Node support নাও থাকতে পারে।
