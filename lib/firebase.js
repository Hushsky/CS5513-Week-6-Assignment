// Import the functions you need from the Firebase SDKs
// initializeApp is used to initialize the Firebase application with configuration
import { initializeApp } from "firebase/app";
// getFirestore is used to get a Firestore database instance
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration object
// This contains all the necessary credentials and settings to connect to your Firebase project
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: process.env.FIRE_APIKEY,                    // API key for Firebase project authentication
  authDomain: process.env.FIRE_AUTHDOMAIN,            // Domain for Firebase Authentication
  projectId: process.env.FIRE_PROJECTID,              // Your Firebase project ID
  storageBucket: process.env.FIRE_STORAGEBUCKET,      // Firebase Storage bucket name
  messagingSenderId: process.env.FIRE_MESSAGINGSENDERID, // Firebase Cloud Messaging sender ID
  appId: process.env.FIRE_APPID,                      // Firebase app ID
  measurementId: process.env.FIRE_MEASUREMENTID       // Google Analytics measurement ID (optional)
};

// Initialize Firebase application with the configuration object
// This creates the main Firebase app instance that other Firebase services will use
const firebaseApp = initializeApp(firebaseConfig);

// Get a Firestore database instance from the initialized Firebase app
// This will be used throughout the application to interact with the Firestore database
const db = getFirestore(firebaseApp);

// Export the database instance so other modules can import and use it
export { db };