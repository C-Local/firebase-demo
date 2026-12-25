import "./App.css";
import {
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { useState, useEffect } from "react";
import { auth } from "./lib/firebase";
import Todo from "./components/Todo";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    // Check the user's authentication state when the app loads
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        // User is signed in
        setUser(currentUser);
      } else {
        // User is signed out
        setUser(null);
      }
    });

    return () => unsubscribe();
  }, []);

  // Sign Up
  const signUp = () => {
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        setUser(userCredential.user);
        console.log("User signed up:", userCredential.user);
      })
      .catch((error) => {
        console.error("Error signing up:", error);
      });
  };

  // Sign In
  const signIn = () => {
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        setUser(userCredential.user);
        console.log("User signed in:", userCredential.user);
      })
      .catch((error) => {
        console.error("Error signing out:", error);
      });
  };

  // Sign Out
  const logOut = () => {
    setPassword("");
    setEmail("");
    signOut(auth)
      .then(() => {
        setUser(null);
        console.log("User signed out");
      })
      .catch((error) => {
        console.error("Error signing out:", error);
      });
  };

  // Hint

  let hintEmail = import.meta.env.VITE_FIREBASE_DEMO_AUTH_EMAIL;
  let hintPassword = import.meta.env.VITE_FIREBASE_DEMO_AUTH_PASSWORD;

  return (
    <>
      <div>
        {!user && (
          <>
            {hintEmail && hintPassword && (
              <div className="hint">
                <button
                  className="hint__button"
                  onClick={() => setShowHint(!showHint)}
                >
                  Hint
                </button>
                {showHint && (
                  <div className="hint__dropdown">
                    <p>{hintEmail}</p>
                    <p>{hintPassword}</p>
                  </div>
                )}
              </div>
            )}
            <h1 className="authenticator_title">Firebase Authentication</h1>
            <input
              id="authenticator_email_input"
              type="text"
              placeholder="Email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="authenticator_input"
            />
            <input
              id="authenticator_password_input"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="authenticator_input"
            />
            {!hintEmail && !hintPassword && (
              <button onClick={signUp}>Sign up</button>
            )}
            <button onClick={signIn}>Sign In</button>
          </>
        )}
      </div>

      {user && (
        <div>
          <Todo />
          <p>Logged in as: {user.email}</p>
          <button onClick={logOut}>Sign Out</button>
        </div>
      )}
    </>
  );
}

export default App;
