# 🚗 Car Rental Agency - Web Application

A complete car rental management system built with HTML, CSS, JavaScript, and Bootstrap. This web application allows customers to browse and book cars, while agencies can manage their vehicle fleet.

## 📋 Table of Contents
- [Features](#features)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Usage](#usage)
- [User Roles](#user-roles)
- [Technologies Used](#technologies-used)
- [Screenshots](#screenshots)
- [Contact](#contact)

## ✨ Features

### For Customers
- **User Registration** - Create account with personal details
- **Browse Cars** - View available cars with filters (Sedan, SUV, Hatchback, Luxury)
- **Book Cars** - Complete booking form with date selection and price calculation
- **Customer Dashboard** - View available cars and manage bookings
- **Booking Management** - Track booking history with booking IDs

### For Agencies
- **Agency Registration** - Register car rental agency with complete details
- **Agency Dashboard** - Manage vehicle inventory
- **Add New Cars** - Add vehicles with specifications (model, seats, fuel type, transmission)
- **Edit Cars** - Update vehicle information
- **View Bookings** - Track all customer bookings

### General Features
- **Responsive Design** - Works on desktop, tablet, and mobile devices
- **Modern UI** - Clean and professional interface
- **Smart Login** - Automatically redirects to appropriate dashboard
- **Price Calculator** - Auto-calculates rental cost with GST
- **State/City Selection** - Dropdown for location selection

## 📁 Project Structure

```
Car Rental Agency/
│
├── html/
│   ├── index.html                    # Homepage
│   ├── login.html                    # Login page
│   ├── customersRegistration.html    # Customer registration
│   ├── carrentalregistration.html    # Agency registration
│   ├── CustomerDashboard.html        # Customer dashboard
│   ├── AgencyDashboard.html          # Agency dashboard
│   ├── AvialableCars.html            # Browse cars page
│   ├── BookCar.html                  # Booking form
│   ├── AddNewCars.html               # Add vehicle form
│   └── ViewBookedCars.html           # View bookings
│
├── CSS/
│   ├── style.css                     # Main stylesheet
│   ├── login.css                     # Login page styles
│   ├── AgencyDashboard.css           # Agency dashboard styles
│   └── AddNewCar.css                 # Add car form styles
│
├── JS/
│   ├── AgencyDashboard.js            # Agency dashboard logic
│   ├── AddNewCars.js                 # Add car functionality
│   ├── CarRentalRegistration.js      # Agency registration logic
│   └── CustomerRegistration.js       # Customer registration logic
│
├── Assets/
│   ├── frontcars.jpg                 # Homepage banner
│   ├── frontimage.jpeg               # Hero section image
│   ├── 1.jpg                         # Registration image
│   └── 1 (2).jpg                     # Registration image
│
└── README.md                         # Project documentation
```

## 🚀 Installation

1. **Clone or Download the Repository**
   ```bash
   git clone <repository-url>
   cd "Car Rental Agency"
   ```

2. **Open in Browser**
   - Navigate to the `html` folder
   - Open `index.html` in your web browser
   - No server setup required - runs directly in browser

3. **Alternative: Use Live Server (Recommended)**
   - Install Live Server extension in VS Code
   - Right-click on `index.html`
   - Select "Open with Live Server"

## 💻 Usage

### For Customers

1. **Register**
   - Click "Register Agency" or browse cars
   - Fill in personal details (name, email, phone, address)
   - Create password
   - Submit registration

2. **Login**
   - Enter registered email and password
   - Automatically redirected to Customer Dashboard

3. **Book a Car**
   - Browse available cars from dashboard
   - Click "Book Now" on desired car
   - Fill booking details:
     - Pickup/Return dates
     - Pickup location
     - License number
   - Review price summary (includes GST)
   - Confirm booking

4. **View Bookings**
   - Check "My Bookings" section in dashboard
   - View booking details and status

### For Agencies

1. **Register Agency**
   - Click "Register Agency" in navbar
   - Fill agency details:
     - Agency name and registration number
     - Founder name
     - Address and location
     - Contact details
   - Create password
   - Submit registration

2. **Login**
   - Enter agency email and password
   - Automatically redirected to Agency Dashboard

3. **Add New Car**
   - Click "Add New Car" button
   - Fill vehicle details:
     - Upload car image
     - Vehicle model and number
     - Seating capacity
     - Rent per day
     - Fuel type and transmission
     - Car type (Sedan/SUV/Hatchback/Luxury)
   - Submit to add to fleet

4. **Manage Fleet**
   - View all vehicles in inventory table
   - Edit vehicle details
   - Track availability status

## 👥 User Roles

### Customer
- Browse and filter cars
- Book cars with date selection
- View booking history
- Manage profile

### Agency
- Add and manage vehicles
- Set rental prices
- View customer bookings
- Update vehicle availability

## 🛠️ Technologies Used

- **HTML5** - Structure and content
- **CSS3** - Styling and animations
- **JavaScript** - Interactivity and logic
- **Bootstrap 4.6** - Responsive framework
- **Font Awesome 6.4** - Icons
- **Google Fonts (Poppins)** - Typography
- **LocalStorage** - Data persistence

## 📱 Key Features Explained

### Smart Login System
The login page automatically detects user type:
- Customer email → Customer Dashboard
- Agency email → Agency Dashboard

### Price Calculator
Automatically calculates:
- Number of rental days
- Subtotal (days × daily rate)
- GST (18%)
- Total amount

### Filter System
Browse cars by category:
- All Cars
- Sedan
- SUV
- Hatchback
- Luxury

### Responsive Design
- Mobile-friendly navigation
- Adaptive layouts
- Touch-friendly buttons
- Optimized for all screen sizes

## 📸 Screenshots

### Homepage
- Hero banner with call-to-action
- Statistics section (500+ cars, 10K+ customers)
- Feature cards
- Footer with links

### Customer Dashboard
- Welcome section
- Available cars grid
- My bookings section
- Quick book buttons

### Agency Dashboard
- Vehicle inventory table
- Add new car button
- Edit functionality
- Status indicators

### Booking Page
- Car preview
- Comprehensive booking form
- Price summary with GST
- Date/time selection

## 📞 Contact

**Car Rental Agency**
- Phone: +91 9876543210
- Email: info@carrental.com
- Website: [Your Website URL]

## 📝 Notes

- All data is stored in browser's LocalStorage
- No backend server required
- Sample data included for demonstration
- Images can be replaced with actual car photos

## 🔒 Security Note

This is a frontend-only demonstration project. For production use:
- Implement proper backend authentication
- Use secure password hashing
- Add server-side validation
- Implement payment gateway
- Use database for data storage

## 📄 License

This project is open source and available for educational purposes.

---

**Developed with ❤️ for Car Rental Management**
