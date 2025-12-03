# HealthMate React Application

This is the React version of the HealthMate Student Health Monitoring Dashboard.

## Features

- **Login System**:

  - Student login: No validation, any username/password accepted
  - Parent login: Format `firstname_parentname` (e.g., `emma_john`)

- **Student Dashboard**:

  - Displays 250+ students (50 from CSV + 200 dynamically generated)
  - Pagination: Initial load of 20 students, "Load More" button to show 20 more at a time
  - Search by student name
  - Health metrics display: Blood Pressure, Sleep Hours, Water Intake, BMI, Heart Rate
  - Modal view for detailed student information
  - Download/Excel open buttons for CSV dataset

- **Parent Dashboard**:
  - View children's health reports
  - Personalized health recommendations
  - Detailed health metrics overview

## Installation & Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## Project Structure

```
healthmate-react/
├── public/
│   ├── student_health_dataset.csv   # CSV dataset with 250 students
│   └── index.html
├── src/
│   ├── components/
│   │   ├── LoginPage.js             # Login interface
│   │   ├── StudentDashboard.js       # Student view with CSV loading
│   │   └── ParentDashboard.js        # Parent view with recommendations
│   ├── App.js                       # Main app with routing
│   ├── data.js                      # Health status functions & fallback data
│   ├── styles.css                   # Complete application styles
│   └── index.js                     # Entry point
```

## Technologies Used

- React 18
- PapaParse (CSV parsing)
- CSS (custom styling matching original design)

## Features Maintained from Original

✅ Exact same UI/styling
✅ CSV dataset integration
✅ Pagination (20 initial, load more)
✅ Search functionality (name only)
✅ 250+ student records
✅ Login system with validation
✅ Health status indicators
✅ Download/Excel buttons
✅ Modal details view
✅ Indian names in dataset

## Demo Credentials

**Student Login:**

- Username: any
- Password: any

**Parent Login:**

- Username: emma_john
- Password: any
