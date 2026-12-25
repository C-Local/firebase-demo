# Firebase Demo

A to-do list with user accounts, built with React and Firebase. Users can sign up, sign in, and create, edit, and delete to-dos that are stored in a cloud database.

This project was completed as guided coursework in Front End Now (FEN), taught by Harry Ashton. The project concept and direction came from the course, and I extended it with the features listed under [My additions](#my-additions).

## Overview

- **Accounts:** sign up, sign in, and sign out with an email address and password
- **To-do list:** add, edit, and delete items after signing in
- **Cloud storage:** to-dos are saved in Firestore and remain after a refresh
- **Demo login:** an optional hint button shows credentials for trying the app

**All users share one list.** To-dos are not separated by account, so anyone who signs in can see and change every item. Please do not enter personal information.

## My additions

- **Optional demo hint:** The sign-in page can show a "Hint" button with demo credentials. The email and password come from environment variables, and if either one is missing, the button is not displayed. The same code can therefore run with or without a public demo account.
- **Demo-only mode:** When demo credentials are set, the "Sign Up" button is hidden, and new accounts are blocked in Firebase.
- **Cleared sign-in form:** Signing out empties the email and password fields, so the next person to use the page does not see the previous user's details.

## Built with

- [React 18](https://react.dev/)
- [Firebase 10](https://firebase.google.com/) Authentication and Cloud Firestore
- [Vite 5](https://vite.dev/)
- CSS

## Project structure

```
firebase-demo/
├── src/
│   ├── assets/
│   │   └── firebase_logo.png     # Browser tab icon
│   ├── components/
│   │   ├── Todo/
│   │   │   ├── index.js
│   │   │   ├── Todo.css
│   │   │   └── Todo.jsx          # To-do list and database actions
│   │   └── Button.jsx            # Practice component (not used)
│   ├── lib/
│   │   └── firebase.js           # Firebase connection
│   ├── pages/
│   │   └── Services.jsx          # Practice page (not used)
│   ├── App.css
│   ├── App.jsx                   # Sign-in page and login state
│   ├── index.css                 # Site-wide styles
│   └── main.jsx                  # Starts the React app
├── .env.dist                     # Template for environment variables
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
└── package.json
```

## Getting started

You need [Node.js](https://nodejs.org/) 20 or later and a Firebase project with these features turned on:

- Authentication, with the Email/Password sign-in method
- Cloud Firestore

1. Clone or download this repository.
2. Install the dependencies:

   ```
   npm install
   ```

3. Copy `.env.dist` to a new file named `.env`, then fill in the values from your Firebase project settings.
4. Start the development server:

   ```
   npm run dev
   ```

5. Open the address shown in the terminal.

### Demo credentials

To show the hint button, create a demo account in your Firebase project and set these values:

```
VITE_DEMO_AUTH_EMAIL="demo@example.com"
VITE_DEMO_AUTH_PASSWORD="your-demo-password"
```

To hide it, remove both lines. Vite includes every `VITE_` value in the public website code, so only use an account that is meant to be shared.

## How it works

### Login state

`App.jsx` uses Firebase's `onAuthStateChanged` to detect when a user signs in or out. It stores the current user in state and shows either the sign-in page or the to-do list. Firebase remembers the login, so users stay signed in after a refresh.

### To-dos

`Todo.jsx` loads the list once when it appears. Each action then follows two steps:

1. Save the change to Firestore.
2. Update the list in React state, so the page changes without loading everything again.

| Action | Firestore function |
| ------ | ------------------ |
| Load   | `getDocs`          |
| Add    | `addDoc`           |
| Edit   | `updateDoc`        |
| Delete | `deleteDoc`        |

## What I practiced

- Adding user accounts with Firebase Authentication
- Creating, reading, updating, and deleting data in Cloud Firestore
- Managing forms and lists with React state
- Showing different content based on login state
- Using environment variables to control an optional feature

## Possible improvements

- Give each user a private list, enforced by Firestore security rules
- Show sign-in and database errors on the page
- Allow to-dos to be marked as complete
- Add visible labels to the form fields
