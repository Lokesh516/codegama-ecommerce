# CodeGama_Ecommerce

This project is a simple e-commerce application built with **React** and **Redux** as part of the CodeGama assignment.  
It includes features such as product listing with category filters, cart management, wallet functionality, and a multi-step checkout process.

---

## Features

### Landing Page
- Displays all products with images, title, and price  
- Category-based filter (e.g., Fashion, Electronics, Home Appliances, etc.)  
- Clear filter option to reset and show all products  
- Add/Remove products to/from cart  

### Cart Page
- Lists all products added to cart  
- Increase / Decrease quantity  
- Remove product from cart  
- Shows product total and cart grand total  

### Wallet Page
- User has a virtual wallet (default balance set to $1000)  
- Option to add money to wallet  
- Wallet transactions recorded (adding & spending)  

### Checkout Page (4 steps)
1. **Personal Info** → name, email, mobile  
2. **Delivery Address** → street, city, state, pincode  
3. **Billing Address** → option to copy delivery address  
4. **Order Summary** → displays details + deducts amount from wallet  

---

## Tech Stack
- React (Frontend)  
- Redux Toolkit (State management)  
- React Router (Navigation)  
- CSS (Styling, responsive UI)  

---

## Quick Start (After Unzipping)
1. Open the extracted folder in terminal.  
2. **Install dependencies:**  
   npm install
3. Start the development server:
   npm run dev
4. Open in browser:
   http://localhost:5173
