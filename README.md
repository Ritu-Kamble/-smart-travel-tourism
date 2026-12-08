# ✈️ Smart Travel Tourism Website

## 1. Project Description

Smart Travel Tourism is a React-based web application that helps users explore different tourist destinations and travel packages.

Users can view destination details, explore tour packages, save their favorite destinations, and submit travel inquiries.

## 2. Project Objectives

- To explore popular tourist destinations.
- To display travel packages.
- To provide destination details.
- To allow users to save favorite destinations.
- To provide a travel inquiry form.

## 3. Features

- Home Page
- Destinations Page
- Destination Details Page
- Tour Packages Page
- View Package Details
- Filter packages by maximum price
- Filter packages by trip duration
- Sort packages by price
- Add and Remove Favorites
- Favorites using LocalStorage
- Contact / Travel Inquiry Form
- Responsive User Interface

## 4. Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website Structure |
| CSS3 | Website Styling |
| JavaScript | Functionality |
| React.js | Frontend Development |
| React Router DOM | Page Navigation |
| Vite | Development Server |
| LocalStorage | Store Favorite Destinations |
| JSON / JavaScript | Local Mock Data |

## 5. Project Structure

```text
smart-travel-tourism/
│
├── public/
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── context/
│   ├── data/
│   ├── App.jsx
│   ├── main.jsx
│   └── global.css
│
├── screenshots/
│   ├── home.png
│   ├── destinations.png
│   ├── packages.png
│   └── contact.png
│
├── package.json
├── README.md
└── .gitignore
```

*Note: This is an overview. Actual folder structure may vary.*

## 6. Installation and Setup

### Step 1: Clone Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Open Project Folder

```bash
cd smart-travel-tourism
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start Development Server

```bash
npm run dev
```

### Step 5: Open in Browser

Open the local URL displayed in the terminal.

Example:

```text
http://localhost:5173/
```

## 7. Project Screenshots

### Home Page

![Home Page](screenshots/home.png)

### Destinations Page

![Destinations Page](screenshots/destinations.png)

### Packages Page

![Packages Page](screenshots/packages.png)

### Contact Page

![Contact Page](screenshots/contact.png)

## 8. Data and Backend Information

- This project uses local JSON / JavaScript mock data.
- No backend server is connected.
- No database is connected.
- Favorites are stored using LocalStorage.
- The Contact Form currently displays a success alert.
- Contact inquiry data is not submitted to a server.

## 9. Future Enhancements

- Backend Integration
- Database Connectivity
- User