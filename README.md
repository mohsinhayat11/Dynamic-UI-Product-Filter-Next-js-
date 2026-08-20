# 🛍️ Dynamic UI Product Filter

A modern and responsive **Dynamic Product Filter UI** built with **Next.js and React**.
The project allows users to browse products, filter products dynamically, and view detailed product information through a clean and responsive interface.

---

## 📌 Project Overview

**Dynamic UI Product Filter** is a frontend web application designed to demonstrate dynamic product filtering and modern e-commerce UI development.

Users can browse a collection of products, filter products based on available criteria, and open an individual product details page.

The interface is designed to be:

* ⚡ Fast and responsive
* 🎨 Modern and clean
* 📱 Mobile-friendly
* 🔍 Easy to navigate
* 🧩 Component-based
* ♻️ Reusable and maintainable

---

## ✨ Features

### 🛒 Product Listing

* Display products dynamically
* Responsive product grid
* Compact product cards
* Product image preview
* Product category
* Product name
* Product description
* Product price

### 🔎 Dynamic Filtering

* Filter products dynamically
* Update product results without reloading the page
* Display an empty state when no products match the selected filters

### 📄 Product Details

Each product has a dedicated details page containing:

* Product image
* Product name
* Category
* Price
* Rating
* Stock status
* Description
* Additional product information

### 📱 Responsive Design

The UI is responsive across different screen sizes.

| Device       | Layout             |
| ------------ | ------------------ |
| Desktop      | 4 products per row |
| Large Tablet | 3 products per row |
| Tablet       | 2 products per row |
| Mobile       | 2 products per row |
| Small Mobile | 1 product per row  |

### 🎨 Modern UI

* Clean card design
* Soft shadows
* Rounded corners
* Hover animations
* Modern color palette
* Responsive spacing
* Accessible focus states

---

## 🛠️ Technologies Used

* **Next.js**
* **React.js**
* **JavaScript**
* **CSS3**
* **HTML5**

---

## 📂 Project Structure

```text
dynamic-product-filter/
│
├── app/
│   ├── products/
│   │   └── [id]/
│   │       └── page.jsx
│   │
│   ├── page.jsx
│   └── layout.jsx
│
├── components/
│   ├── ProductCard.jsx
│   ├── ProductList.jsx
│   └── ProductFilter.jsx
│
├── data/
│   └── products.js
│
├── styles/
│   └── globals.css
│
├── public/
│   └── images/
│
├── package.json
├── package-lock.json
└── README.md
```

> The exact folder structure may vary depending on the project configuration.

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/dynamic-product-filter.git
```

### 2. Navigate to the Project

```bash
cd dynamic-product-filter
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Run the Development Server

```bash
npm run dev
```

### 5. Open in Browser

Open:

```text
http://localhost:3000
```

---

## 🧩 Main Components

### ProductCard

The `ProductCard` component displays individual product information.

It includes:

* Product image
* Category
* Product name
* Description
* Price
* View Details button

Example:

```jsx
<ProductCard
  key={product.id}
  product={product}
/>
```

---

### ProductList

The `ProductList` component receives the filtered products and renders the product cards dynamically.

```jsx
<section className="product-grid">
  {products.map((product) => (
    <ProductCard
      key={product.id}
      product={product}
    />
  ))}
</section>
```

If there are no matching products, an empty state is displayed.

---

## 🔗 Product Details

Each product can be opened through a dynamic route:

```text
/products/[id]
```

For example:

```text
/products/1
/products/2
/products/3
```

The product ID is used to display the corresponding product information.

---

## 🎯 Key Learning Outcomes

This project demonstrates practical knowledge of:

* React components
* Props
* Dynamic rendering
* Array `.map()`
* Conditional rendering
* Next.js routing
* Dynamic routes
* Responsive CSS
* CSS Grid
* Component-based architecture
* UI/UX principles
* Reusable components

---

## 📱 Responsive Layout

The product grid automatically adapts to different screen sizes.

```text
Desktop
┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐
│      │ │      │ │      │ │      │
│Product│ │Product│ │Product│ │Product│
└──────┘ └──────┘ └──────┘ └──────┘


Tablet
┌──────┐ ┌──────┐
│Product│ │Product│
└──────┘ └──────┘
┌──────┐ ┌──────┐
│Product│ │Product│
└──────┘ └──────┘


Mobile
┌──────────┐
│  Product │
└──────────┘
┌──────────┐
│  Product │
└──────────┘
```

---

## 🔮 Future Improvements

Possible future improvements include:

* 🛒 Add shopping cart functionality
* ❤️ Add wishlist functionality
* 🔐 Add user authentication
* 💳 Add checkout functionality
* 🔎 Add advanced search
* ↕️ Add price sorting
* ⭐ Add rating-based filtering
* 🏷️ Add multiple category filters
* 🌐 Connect to a real product API
* 🗄️ Add database integration
* 🌙 Add dark mode
* ⚡ Add loading skeletons

---

## 📸 Screenshots

Add your project screenshots here:

```md
![Product Listing](./screenshots/product-list.png)

![Product Details](./screenshots/product-details.png)
```

---

## 📄 License

This project is created for **learning and portfolio purposes**.

---

## 👨‍💻 Author

**Mohsin Hayat**

Software Engineering Student
Interested in **Full-Stack Web Development, React, Next.js, and AI Integration**.

---

⭐ If you find this project useful, consider giving it a star on GitHub.
