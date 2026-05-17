

### 1. HTML Structure
The HTML file builds the main structure of the pharmacy system.
It contains the page title, input fields for medicine name, price, and quantity, buttons, statistics section, search box, and the medicine table.

### 2. CSS Styling
The CSS file is responsible for the design of the website.
It controls colors, spacing, layout, buttons, table style, responsive design, and dark mode appearance.

### 3. JavaScript Logic
The JavaScript file controls the functionality of the system.
It handles adding medicines, deleting medicines, searching, updating statistics, saving data, and switching between light and dark mode.

### 4. Medicine Class
The Medicine class is used to create medicine objects.
Each medicine has an ID, name, price, and stock quantity.

### 5. Inventory Array
The inventory array stores all medicines added by the user.
Every new medicine is pushed into this array.

### 6. Add Medicine Feature
When the user enters medicine data and clicks the add button, the system validates the input, creates a new medicine object, adds it to the inventory, saves it, and updates the table.

### 7. Delete Medicine Feature
Each medicine row has a delete button.
When clicked, the system removes the selected medicine from the inventory after confirmation.

### 8. Search Feature
The search input filters medicines dynamically.
When the user types a medicine name, only matching medicines appear in the table.

### 9. Statistics Feature
The system calculates the total number of medicines and the total value of the inventory.
The total value is calculated by multiplying each medicine price by its stock quantity.

### 10. Local Storage
Local Storage is used to save medicine data inside the browser.
This allows the data to remain available even after refreshing or closing the page.

### 11. Cookies
Cookies are used to save the user's name and theme preference.
This makes the system remember the user when they open the website again.

### 12. Dark Mode
The dark mode feature changes the appearance of the website.
The selected theme is saved so it remains active next time.