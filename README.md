# Age Calculator ⏳

A simple, lightweight, and responsive web-based application that calculates a user's exact age in years based on their selected date of birth. 

## 🚀 Features
* *Dynamic Calculation:* Automatically determines age using real-time dates.
* *Input Validation:* Prompts an alert if the calculate button is pressed without a date selection.
* *Clean Interface:* Structured cleanly with isolated HTML structure, CSS styling, and JavaScript logic.

## 📂 Project Structure
Age-Calculator/
├── index.html   # Defines the user interface layout (input field, button, result text)
├── style1.css   # Handles layout styling and responsiveness
└── index.js     # Manages age calculation and validation logic


## 🛠️ Code Breakdown

### 1. HTML (index.html)
Creates a container centered on the page containing a dynamic HTML5 date picker (<input type="date">), a submission button, and a dedicated results paragraph.

### 2. JavaScript (index.js)
* Targets DOM elements via getElementById.
* Validates user inputs using an conditional check.
* Tracks dates accurately by comparing current calendar months and days against user birth months and days to prevent prematurely adding an extra year.

## ⚙️ Setup and Installation   
1. *Navigate into the folder:*
   cd Age-Calculator
   
3. *Launch the project:*
   Open index.html directly in web browser (Chrome) to view and run the application.

