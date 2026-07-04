# To-Do List Life Dashboard

A simple, clean productivity dashboard to help organize your day.

## 📋 Project Overview

This project is a web-based life dashboard built as part of the AWS Coding Camp assignment. It helps users manage their daily activities through an intuitive interface featuring time tracking, task management, focus timer, and quick website access.

## ✨ Features

### Required Features (MVP)

#### 🕒 Greeting
- Real-time clock display (HH:MM:SS)
- Current date with day name
- Dynamic greeting based on time of day:
  - Good Morning (5:00 - 11:59)
  - Good Afternoon (12:00 - 16:59)
  - Good Evening (17:00 - 20:59)
  - Good Night (21:00 - 4:59)

#### ⏱️ Focus Timer
- Default 25-minute Pomodoro timer
- Start, Stop, and Reset controls
- Real-time countdown display
- Alert notification when timer completes

#### ✅ To-Do List
- Add new tasks
- Edit existing tasks
- Mark tasks as done/undone with checkbox
- Delete tasks
- Tasks automatically saved to Local Storage
- Empty state message when no tasks exist

#### 🔗 Quick Links
- Add favorite website links (name + URL)
- Open links in new tab
- Delete links
- URL validation (must start with http:// or https://)
- Links saved to Local Storage
- Empty state message when no links exist

### Bonus Challenges (5 implemented - ALL!)

#### 🌓 Light / Dark Mode
- Toggle between light and dark themes
- Smooth transitions between themes
- Theme preference saved to Local Storage
- Loads last selected theme on revisit

#### 👤 Custom Name in Greeting
- Edit and save custom name
- Name displayed in greeting section
- Saved to Local Storage
- Default: Yugi Saeful
- Inline edit with save/cancel buttons

#### ⏲️ Change Pomodoro Time
- Adjust timer duration (1-120 minutes)
- Set custom focus time before starting
- Duration saved to Local Storage
- Loads last set duration on revisit

#### 🚫 Prevent Duplicate Tasks
- Checks for existing tasks (case-insensitive)
- Shows alert if duplicate task detected
- Prevents accidental duplicate entries
- Also enforced when editing tasks

#### 🔄 Sort Tasks
- Sort by Newest First (default)
- Sort by Oldest First
- Sort by Alphabetical
- Sort by Completed First
- Sort by Pending First
- Sort preference maintained during session

## 🛠️ Technology Stack

- **HTML5** - Semantic structure
- **CSS3** - Modern styling with CSS Variables
- **Vanilla JavaScript** - No frameworks or libraries
- **Local Storage API** - Client-side data persistence

## 📁 File Structure

```
CodingCamp-29June26-yugisfl/
│
├── index.html          # Main HTML file
├── css/
│   └── style.css       # Single CSS file (as required)
├── js/
│   └── script.js       # Single JavaScript file (as required)
└── README.md           # This file
```

## 🚀 How to Use

1. **Open the Dashboard**
   - Open `index.html` in any modern browser
   - Works offline, no internet required

2. **Customize Your Name**
   - Click the edit icon (✏️) next to "Hello, Yugi Saeful!"
   - Enter your name and click "Save"
   - Or click "Cancel" to keep current name

3. **Use the Focus Timer**
   - Adjust duration if needed (default: 25 minutes)
   - Click "Start" to begin the countdown
   - Click "Stop" to pause
   - Click "Reset" to restart

4. **Manage Your Tasks**
   - Type a task in the input field
   - Press Enter or click "Add" to create
   - Use "Sort by" dropdown to organize tasks (Newest, Oldest, Alphabetical, Completed, Pending)
   - Click checkbox to mark as done
   - Click "Edit" to modify task text
   - Click "Delete" to remove task

5. **Add Quick Links**
   - Enter link name and URL
   - URL must start with http:// or https://
   - Click "Add Link" to save
   - Click × on link badge to remove

6. **Toggle Theme**
   - Click the theme button (🌙 for dark mode, ☀️ for light mode)
   - Theme automatically switches between light and dark

## 💾 Local Storage

All data is stored locally in your browser using the Local Storage API:

- `dashboard_tasks` - Your to-do list tasks
- `dashboard_links` - Your quick links
- `dashboard_name` - Custom greeting name
- `dashboard_theme` - Light/dark mode preference
- `dashboard_pomodoro` - Custom timer duration

To clear all saved data, open browser Console and run:
```javascript
localStorage.clear()
```

## 🎨 Design Features

- **Modern UI** - Clean Google-inspired design with subtle shadows
- **Responsive Design** - Works on mobile, tablet, and desktop
- **Smooth Animations** - Fade-in effects and hover states
- **Light/Dark Theme** - Beautiful color schemes for both modes
- **Card-based Layout** - Clean and organized interface
- **Custom Scrollbar** - Styled for better aesthetics
- **Accessibility** - Focus states and semantic HTML
- **Professional Typography** - Segoe UI for clarity

## 🌐 Browser Compatibility

Tested and working on:
- ✅ Google Chrome 90+
- ✅ Mozilla Firefox 88+
- ✅ Microsoft Edge 90+
- ✅ Safari 14+

## 📝 Assignment Details

- **Course**: AWS Coding Camp
- **Batch**: 29 June 2026
- **Developer**: Yugi Saeful
- **Project**: To-Do List Life Dashboard
- **Constraints**: HTML + CSS + Vanilla JS only, 1 CSS file, 1 JS file
- **Challenges Completed**: 5 out of 5 ✅
  1. ✅ Light / Dark mode
  2. ✅ Custom name in greeting
  3. ✅ Change Pomodoro time
  4. ✅ Prevent duplicate tasks
  5. ✅ Sort tasks

## 📄 License

© 2026 - Created for AWS Coding Camp Assignment

---

**Note**: All data is stored locally in your browser. Clearing browser data will delete all saved information.
