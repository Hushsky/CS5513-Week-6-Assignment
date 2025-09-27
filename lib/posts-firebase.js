// Import the database connection from the firebase configuration file
import { db } from './firebase';
// Import Firebase Firestore functions needed for database operations
import { collection, getDocs, query, where, documentId } from 'firebase/firestore';

// Function to get all posts from Firebase, sorted alphabetically by title
// This function is used to display a list of posts on the main page
export async function getSortedPostsData() {
    // Create a reference to the "posts" collection in the Firestore database
    const myCollectionRef = collection(db, "posts");
    
    // Execute the query to get all documents from the posts collection
    // getDocs returns a QuerySnapshot containing all matching documents
    const querySnapshot = await getDocs(myCollectionRef);
    
    // Transform the QuerySnapshot into an array of JavaScript objects
    // Each document becomes an object with its document ID and all its data fields
    const jsonObj = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    
    // Sort the posts array alphabetically by title
    // localeCompare provides proper string comparison that handles special characters and locale-specific sorting
    jsonObj.sort(function (a, b){return a.title.localeCompare(b.title);

    });
    
    // Transform the sorted array to only include essential properties for the list view
    // This reduces data transfer and only includes what's needed for displaying the post list
    return jsonObj.map(item => {
        return{
            id: item.id.toString(),    // Convert document ID to string for URL compatibility
            title: item.title,         // Post title for display
            date: item.date            // Post date for display
        }
    });
}


// Function to get all post IDs for dynamic routing
// This function is used by Next.js to generate static paths for dynamic routes like /posts/[id]
export async function getAllPostIds() {
    // Create a reference to the "posts" collection in the Firestore database
    const myCollectionRef = collection(db, "posts");
    
    // Execute the query to get all documents from the posts collection
    const querySnapshot = await getDocs(myCollectionRef);
    
    // Transform the QuerySnapshot into an array of objects containing only the document IDs
    // We only need the IDs for generating routes, not the full document data
    const jsonObj = querySnapshot.docs.map(doc => ({ id: doc.id }));
    
    // Transform the array to the format required by Next.js dynamic routing
    // Next.js expects an array of objects with a 'params' property containing the dynamic route parameters
    return jsonObj.map(item => {
        return {
            params: {                    // Next.js dynamic route parameter object
                id: item.id.toString()  // Convert document ID to string for URL parameter
            }
        }
    });
}

// Function to get specific post data by ID from Firebase
// This function is used to fetch individual post content for dynamic pages
export async function getPostData(id) {
    // Create a reference to the "posts" collection in the Firestore database
    const myCollectionRef = collection(db, "posts");
    
    // Create a query to search for a document with a specific ID
    // documentId() refers to the document's unique identifier
    // The query searches for documents where the document ID equals the provided id parameter
    const searchQuery = query(
        myCollectionRef,
        where(
            documentId(),  // Firebase function to reference the document ID field
            "==",          // Equality operator
            id             // The ID we're searching for
        )
    );
    
    // Execute the query to get documents matching the search criteria
    const querySnapshot = await getDocs(searchQuery);
    
    // Transform the QuerySnapshot into an array of JavaScript objects
    // Each document becomes an object with its document ID and all its data fields
    const jsonObj = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    
    // Check if no post was found with the given ID
    if (jsonObj.length === 0) {
        // Return a default "not found" object if post doesn't exist
        // This prevents the application from crashing when accessing non-existent posts
        return {
            id: id,                    // Return the requested ID
            title: 'Not Found',        // Error title for display
            date: '',                  // Empty date string
            contentHtml: 'Not Found'   // Error content for display
        }
    } else {
        // Return the first (and should be only) matching post
        // Since document IDs should be unique, this will be the correct post
        return jsonObj[0];
    }
}