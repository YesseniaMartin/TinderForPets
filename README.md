# 🐾 PetMatch - Tinder for Pets

PetMatch is a fun, Tinder-inspired web application that helps users discover random pets available for adoption. Users can browse adorable pets one at a time, similar to swiping through dating profiles, using data fetched from a public pet API.

## 🚀 Features

- 🐶 Display random adoptable pets
- 📸 Shows pet image, name, breed, age, and description (when available)
- 🔄 Fetch a new random pet with the click of a button
- 📱 Responsive design for desktop and mobile
- 🎨 Clean and modern user interface

## 🛠️ Built With

- **HTML5** – Structure and layout
- **CSS3** – Styling and responsive design
- **JavaScript (Vanilla JS)** – Application logic and API requests
- **Fetch API** – Retrieves pet data asynchronously

## 🌐 API Used

This project uses Brian Holt's Random Pet API:

**Endpoint**
```
https://pet.btholt.workers.dev/pets/random
```

The API provides random pet information including:

- Pet name
- Animal type
- Breed
- Age
- Description
- Pet image(s)

## 📂 Project Structure

```
PetMatch/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## 💡 How It Works

1. The application loads.
2. JavaScript sends a request to the Random Pet API.
3. A random pet is returned.
4. The pet's information is displayed on the page.
5. Clicking the "Next" or "Like" button fetches another random pet.

## 📸 Improvements
- ❤️ Like/Favorite pets
- 👎 Pass/Skip pets


## 📸 Future Improvements


- 🔍 Filter by animal type or breed
- 📍 Search by location
- 💾 Save favorite pets using Local Storage
- 🌙 Dark mode


## 📚 What I Learned

During this project I practiced:

- Working with REST APIs
- Using the Fetch API
- Handling asynchronous JavaScript with Promises
- DOM manipulation
- Event listeners
- Responsive web design
- Organizing front-end project structure

## 👨‍💻 Author

Created by Yessenia Martin

---

Made with ❤️ for pet lovers.