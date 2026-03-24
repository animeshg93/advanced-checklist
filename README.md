# Mindful To-Do List PWA - Multi-User Edition

A beautiful, responsive to-do list app that allows multiple users to edit the same task list in real-time using Netlify Database.

## Features

- ✅ **Multi-User Support** - Multiple users can edit the same task list
- ✅ **Real-time Sync** - Changes sync across all connected devices
- ✅ **PWA** - Install as a native-looking app on mobile and desktop
- ✅ **Drag & Drop** - Reorder tasks by dragging
- ✅ **Edit Tasks** - Click the edit icon to modify task text
- ✅ **Task Limit** - Maximum 15 tasks per list (oldest removed when exceeded)
- ✅ **Dark Theme** - Easy-on-the-eyes dark interface
- ✅ **Offline Ready** - Service worker for offline capability

## Setup Instructions

### Prerequisites
- Node.js installed
- Netlify CLI installed (`npm install -g netlify-cli`)
- A Netlify account

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Link to Netlify
```bash
netlify link
```
Select your existing site or create a new one.

### Step 3: Initialize Database
```bash
netlify env:set NETLIFY_DATABASE_URL your-database-url
```
Or run:
```bash
npm run build
```
This will automatically provision the database.

### Step 4: Run Locally
```bash
npm run dev
```
This starts the Netlify dev server with database access.

### Step 5: Deploy
```bash
netlify deploy --prod
```

## Project Structure

```
.
├── index.html                 # Main PWA app
├── manifest.json             # PWA configuration
├── sw.js                     # Service worker
├── package.json              # Dependencies
├── migrations/
│   └── 001_create_tasks.sql # Database schema
├── netlify/functions/
│   ├── getTasks.js          # GET /api/tasks
│   ├── addTask.js           # POST /api/tasks/add
│   ├── updateTask.js        # PUT /api/tasks/update
│   └── deleteTask.js        # DELETE /api/tasks/delete
└── scripts/
    └── migrate.js           # Database setup script
```

## API Endpoints

### Get All Tasks
```
GET /api/tasks?listId=default
```

### Add a Task
```
POST /api/tasks/add
{
  "text": "Buy groceries",
  "listId": "default"
}
```

### Update a Task
```
PUT /api/tasks/update
{
  "id": 1,
  "text": "Buy groceries",
  "completed": false,
  "listId": "default"
}
```

### Delete a Task
```
DELETE /api/tasks/delete
{
  "id": 1,
  "listId": "default"
}
```

## Multi-User Sharing

To share a task list with others:

1. All users use the same `LIST_ID` in the app (currently hardcoded as `"default"`)
2. Share the app URL with others
3. Changes sync automatically across all users

**Future Enhancement:** Add user authentication and multiple list support.

## Database Schema

```sql
CREATE TABLE tasks (
  id SERIAL PRIMARY KEY,
  text VARCHAR(255) NOT NULL,
  completed BOOLEAN DEFAULT FALSE,
  list_id VARCHAR(50) DEFAULT 'default',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Performance Notes

- Real-time sync: Polling every 5 seconds (can be optimized with WebSockets)
- Max 15 tasks per list (database limit)
- Free tier supports plenty of requests for small teams

## Troubleshooting

### Database not connecting
```bash
netlify env:get NETLIFY_DATABASE_URL
```
Make sure the database URL is set.

### Functions not working locally
```bash
netlify dev
```
Use the official dev command, not `npm run dev`.

### Tasks not syncing
Check browser console for API errors. Ensure all functions deployed successfully.

## Future Improvements

- [ ] Real-time WebSocket sync (replace polling)
- [ ] User authentication & personal lists
- [ ] Task priorities and categories
- [ ] Recurring tasks
- [ ] Persistent drag-and-drop ordering
- [ ] Task search and filtering

## License

MIT
