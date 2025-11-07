# Week 5 Lab - Project Structure

## Overview
Multi-page React application with routing for AJAX & JSON API labs.

## Navigation
Each lab is on its own page. Use the navigation bar to switch between labs.

## Pages Created

### Home Page (`/`)
- Overview of all labs
- Links to each lab
- Learning objectives

### Micro-Labs
1. **Micro-Lab 1** (`/micro-lab-1`) - Basic fetch and display
2. **Micro-Lab 2** (`/micro-lab-2`) - Error handling
3. **Micro-Lab 3** (`/micro-lab-3`) - Loading states with spinner

### Capstone Labs
1. **Weather Widget** (`/weather-widget`) - Fetch weather data
2. **Search-as-You-Type** (`/search`) - Dynamic search with debouncing

## File Structure

```
Week5-Lab/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx         # Nav bar component
│   │   └── Navigation.css
│   ├── pages/
│   │   ├── Home.jsx              # Landing page
│   │   ├── Home.css
│   │   ├── MicroLab1.jsx         # Lab 1 page
│   │   ├── MicroLab2.jsx         # Lab 2 page
│   │   ├── MicroLab3.jsx         # Lab 3 page
│   │   ├── WeatherWidget.jsx    # Capstone 1
│   │   ├── SearchAsYouType.jsx  # Capstone 2
│   │   └── LabPage.css          # Shared styles
│   ├── App.jsx                   # Router setup
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── requirements.md               # Lab requirements
├── README.md                    # Quick start
└── package.json
```

## Features Implemented

### Navigation
- ✅ Purple gradient navbar
- ✅ Links to all lab pages
- ✅ Responsive design
- ✅ Active route highlighting (via React Router)

### Each Lab Page Includes
- ✅ Title and description
- ✅ Task/requirements section
- ✅ Live demo/interactive section
- ✅ Code examples
- ✅ Working fetch implementations

### Micro-Lab 1
- Fetch post from JSONPlaceholder
- Display title and body
- Try different post IDs

### Micro-Lab 2
- Error handling with try/catch
- Check response.ok
- Display inline error messages
- Test with invalid IDs

### Micro-Lab 3
- Loading spinner during fetch
- Hide on success or error
- Disabled button during loading

### Weather Widget
- Search for city weather
- Mock data (students add real API)
- Display temp, humidity, wind speed
- Loading and error states

### Search-as-You-Type
- Real-time user search
- 300ms debounce
- Highlight matching text
- Filter by name or email
- Display results count

## Running the Project

```bash
npm install
npm run dev
```

Open browser to `http://localhost:5173/`

## Routes

- `/` - Home page
- `/micro-lab-1` - Micro-Lab 1
- `/micro-lab-2` - Micro-Lab 2
- `/micro-lab-3` - Micro-Lab 3
- `/weather-widget` - Weather Widget
- `/search` - Search-as-You-Type

## Technologies Used

- React 19
- Vite
- React Router DOM v6
- JSONPlaceholder API
- CSS3 (gradients, animations)

## Design Features

- Modern gradient UI
- Card-based layouts
- Loading spinners
- Error states
- Responsive design
- Smooth transitions
- Highlighted search results

## Lab Status

✅ All 5 lab pages created
✅ Navigation working
✅ Routing configured
✅ Fetch implementations
✅ Error handling
✅ Loading states
✅ Responsive design

Ready for development and screenshots!

