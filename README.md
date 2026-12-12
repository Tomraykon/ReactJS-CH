# RePlay - Retro Gaming E-commerce

RePlay is an e-commerce project developed for Coderhouse, focused on retro gaming products such as video games, consoles, accessories, and peripherals, mainly from the PlayStation 2 and PlayStation 3 generations.

The project is being developed using ReactJS.

## Current Progress

The following components and features have been implemented:

- **Navbar:** Main navigation bar with links to product categories, user authentication menu, and account options.
- **Cart Widget:** Shopping cart icon with an item counter.
- **Hero:** Main introductory section of the website.
- **MainLayout:** Shared layout that keeps the Navbar and Cart Widget visible across all pages.
- **ItemListContainer:** Container responsible for retrieving and filtering products by category from Firebase.
- **ItemList:** Component that renders the product list.
- **Item:** Individual product card.
- **ItemDetailContainer:** Container responsible for retrieving individual product data from Firestore using its ID.
- **ItemDetail:** Displays the complete information of a selected product.
- **ItemCount:** Quantity selector with stock validation and an Add to Cart button.
- **CartContext:** Context responsible for managing the shopping cart and its operations.
- **Cart:** Shopping cart page displaying added products, quantities, subtotals, and order summary.
- **Firebase Configuration:** Firebase SDK integration using environment variables.
- **Cloud Firestore:** Database used to store and retrieve product information and customer orders.
- **Product Service:** Functions to retrieve all products, filter products by category, and retrieve individual products.
- **AuthContext:** Context responsible for managing user authentication and session state.
- **User Registration:** Account creation using Firebase Authentication.
- **Login and Logout:** User authentication with email and password.
- **Checkout:** Protected checkout page requiring an authenticated user and a non-empty cart.
- **Delivery Form:** Form for collecting and validating customer delivery information.
- **Order Service:** Function responsible for creating and storing customer orders in Firestore.
- **Order Confirmation:** Confirmation page displaying the generated order ID after a successful purchase.
- **Firestore Security Rules:** Rules protecting product data and restricting access to order creation and modification.

## Current Work

I am currently working on adding more products to the different categories and developing a footer for the website.

## Technologies Used

- ReactJS
- React Router DOM
- Firebase Authentication
- Cloud Firestore
- CSS
- Vite
- Lucide React