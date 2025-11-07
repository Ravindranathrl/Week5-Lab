# Week 5 Lab - AJAX & JSON APIs with Fetch

## Overview
Build React components that fetch data from APIs, handle errors gracefully, and provide good UX with loading states and error handling.

---

## Micro-Lab 1: Basic Fetch & Display

**Task:**
- Fetch post with ID=2 from JSONPlaceholder API
- Display both title and body in the DOM
- Endpoint: `https://jsonplaceholder.typicode.com/posts/2`

**Stretch Goal:**
- Try fetching post ID=150
- Handle the response appropriately

**What You'll Learn:**
- Basic fetch syntax
- Async/await pattern
- Displaying API data in React

---

## Micro-Lab 2: Error Handling

**Task:**
- Handle invalid post IDs
- Show inline error message when fetch fails
- Display JSON data when successful
- Use `response.ok` to check status

**Stretch Goals:**
- Catch network errors (offline mode)
- Show different messages for different error types
- Add retry button

**What You'll Learn:**
- Error handling with fetch
- Checking HTTP status codes
- UX for error states

---

## Micro-Lab 3: Loading States

**Task:**
- Add spinner/loading indicator during fetch
- Show spinner before data loads
- Hide spinner when data arrives

**Stretch Goal:**
- Hide spinner on error
- Show skeleton UI instead of spinner

**What You'll Learn:**
- Loading state management
- Better UX during async operations
- Conditional rendering in React

---

## Capstone Lab 1: Weather Widget

**Goal:** Build a weather widget that fetches and displays weather data

### Requirements:
1. Fetch weather data from a weather API
2. Display the following information:
   - Temperature
   - Humidity
   - Wind speed
3. Use card UI for display
4. Add loading spinner during fetch

### Implementation Steps:
1. **Step 1:** Fetch geocode data (lat/long for a city)
2. **Step 2:** Use coordinates to fetch weather data
3. **Step 3:** Render weather info in the DOM
4. **Step 4:** Add spinner during loading

### Stretch Goals:
- Offline fallback using `sample_weather.json`
- Cache last successful result in localStorage
- Allow user to search for different cities
- Show weather icon based on conditions
- Display forecast for next few days

### API Options:
- OpenWeatherMap API
- WeatherAPI.com
- National Weather Service API

---

## Capstone Lab 2: Search-as-You-Type

**Goal:** Build a dynamic search interface with real-time results

### Requirements:
1. Input field that triggers search on typing
2. Fetch users from API based on search query
3. Render dynamic list of results
4. Implement debounce (wait before searching)
5. Filter results by name

### Implementation Steps:
1. Create search input component
2. Add onChange handler with debounce
3. Fetch users from API: `https://jsonplaceholder.typicode.com/users`
4. Filter results based on search term
5. Display results in a list

### UX Requirements:
- Show spinner during load
- Retry on fail with retry button
- Display "No results" when empty
- Handle network errors

### Stretch Goals:
- Highlight matching text in results
- Cache previous queries to avoid refetching
- Add keyboard navigation (arrow keys, Enter)
- Show user details on click
- Add debounce delay indicator

---

## Technical Requirements

### All Labs Should Include:
- Clean component structure
- Proper error handling
- Loading states
- Responsive design
- No console errors

### Fetch Pattern to Use:
```javascript
async function fetchData(url) {
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  
  const data = await response.json();
  return data;
}
```

### Error Handling Pattern:
```javascript
try {
  const data = await fetchData(url);
  // use data
} catch (error) {
  // show error message
  console.error('Fetch error:', error);
}
```

---

## Evaluation Criteria

### Micro-Labs (30%)
- All three micro-labs completed
- Proper fetch implementation
- Error handling works
- Loading states implemented

### Capstone Labs (70%)
- Weather Widget (35%)
  - Fetches real data
  - Displays all required info
  - Good UI/UX
  - Error handling
  
- Search-as-You-Type (35%)
  - Real-time search works
  - Debounce implemented
  - Results display correctly
  - Loading and error states

### Stretch Goals (Bonus)
- Extra credit for completing stretch goals
- Better UX implementation
- Additional features

---

## Resources

**APIs to Use:**
- JSONPlaceholder: `https://jsonplaceholder.typicode.com`
- OpenWeatherMap: `https://openweathermap.org/api`
- WeatherAPI: `https://www.weatherapi.com`

**Key Concepts:**
- Fetch API
- Async/Await
- Promises
- Error handling with try/catch
- HTTP status codes (200, 404, 500)
- response.ok vs response.status
- Loading states
- Debouncing

**HTTP Status Codes:**
- 200-299: Success
- 400-499: Client errors (404 Not Found)
- 500-599: Server errors
- Network errors: No response

---

## Getting Started

```bash
npm install
npm run dev
```

Create components in `src/components/`:
- `MicroLab1.jsx` - Basic fetch
- `MicroLab2.jsx` - Error handling
- `MicroLab3.jsx` - Loading states
- `WeatherWidget.jsx` - Capstone 1
- `SearchAsYouType.jsx` - Capstone 2

Good luck! Focus on clean code, good UX, and proper error handling.

