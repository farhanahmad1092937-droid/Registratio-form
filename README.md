# Registration Form

A dynamic, fully functional registration form built with **HTML, CSS, and JavaScript**. This application provides a complete student course registration system with form validation, CRUD operations, and real-time fee calculation.

## 🎯 Features

### Core Functionality
- ✅ **Student Registration** - Register students with their personal and course information
- ✅ **Form Validation** - Real-time validation with error messages for all input fields
- ✅ **Edit Records** - Modify existing student registrations with a single click
- ✅ **Delete Records** - Remove student records from the system
- ✅ **Clear Form** - Reset all fields to start a new entry
- ✅ **Dynamic Fee Calculation** - Automatically calculate fees based on selected course credits

### Technical Features
- 🎨 **Responsive Design** - Clean and user-friendly interface
- 📊 **In-Memory Data Storage** - Pre-loaded with sample student records
- 💰 **Automatic Fee Computation** - Fee calculated at PKR 2,500 per credit hour
- 🔍 **Real-Time Feedback** - Input validation with visual error indicators
- ⚡ **Event-Driven Architecture** - Efficient DOM manipulation using event listeners

## 📋 Pre-Loaded Courses

The system comes with 4 available courses:

| Course Code | Course Title | Credits |
|---|---|---|
| COSC-3145 | Web Technologies | 4 |
| COSC-2134 | Data Structures | 4 |
| COSC-3121 | Database Systems | 3 |
| MATH-2112 | Linear Algebra | 3 |

## 👥 Sample Data

The form includes 3 pre-loaded student registrations:

1. **Ahmed Ali** - Registration: F22BDOCS1M01011 | Course: COSC-2134
2. **Sara Malik** - Registration: F22BDOCS1M01023 | Course: COSC-2134
3. **Usman Tariq** - Registration: F22BDOCS1M01035 | Course: MATH-2112

## 🚀 How to Use

### 1. **Register a New Student**
   - Fill in all required fields:
     - Registration Number
     - Full Name
     - Father's Name
     - Email Address
     - Select a Course
   - The credit hours and fee will automatically populate
   - Click **"Register Course"** to submit

### 2. **Edit a Registration**
   - Click the **"Edit"** button next to any student record
   - Modify the desired fields
   - Click **"Save Changes"** to update

### 3. **Delete a Record**
   - Click the **"Delete"** button next to any student record
   - The record will be removed immediately

### 4. **Clear Form**
   - Click the **"Clear"** button to reset all fields
   - Useful when starting a new registration

### 5. **Course Selection**
   - Select a course from the dropdown
   - Credit hours and fee will auto-calculate based on:
     - **Fee Rate**: PKR 2,500 per credit hour
     - **Example**: 4 credits × 2,500 = PKR 10,000

## 📁 Project Structure
