// Import Node.js built-in modules for file system operations and path handling
import fs from 'fs';        // File system module for reading files
import path from 'path';    // Path module for handling file and directory paths

// Define the data directory path by joining current working directory with 'data' folder
// process.cwd() returns the current working directory where the Node.js process was launched
const dataDir = path.join(process.cwd(), 'data');

// Function to get all posts data sorted alphabetically by title
// This function is used for displaying a list of posts on the main page
export function getSortedPostsData() {
    // Construct the full file path to the posts.json file
    const filePath = path.join(dataDir, 'posts.json');
    
    // Read the JSON file synchronously and get its content as a string
    // 'utf8' encoding ensures the file is read as text
    const jsonString = fs.readFileSync(filePath, 'utf8');
    
    // Parse the JSON string into a JavaScript object/array
    const jsonObj = JSON.parse(jsonString);
    
    // Sort the posts array alphabetically by title using localeCompare
    // localeCompare provides proper string comparison that handles special characters
    jsonObj.sort(function (a, b) {
        return a.title.localeCompare(b.title);
    });
    
    // Transform the sorted array to only include essential properties for the list view
    // This reduces data transfer and only includes what's needed for the post list
    return jsonObj.map(item => {
        return {
          id: item.id.toString(),    // Convert ID to string for URL compatibility
          title: item.title,         // Post title for display
          date: item.date            // Post date for display
        }
      });
}

// Function to get all post IDs for dynamic routing
// This function is used by Next.js to generate static paths for dynamic routes
export function getAllPostIds() {
    // Construct the full file path to the posts.json file
    const filePath = path.join(dataDir, 'posts.json');
    
    // Read the JSON file synchronously and get its content as a string
    const jsonString = fs.readFileSync(filePath, 'utf8');
    
    // Parse the JSON string into a JavaScript object/array
    const jsonObj = JSON.parse(jsonString);
    
    // Debug log to see all posts data in console (useful for development)
    console.log(jsonObj);
    
    // Transform the array to the format required by Next.js dynamic routing
    // Next.js expects an array of objects with a 'params' property containing the dynamic route parameters
    return jsonObj.map(item => {
        return {
          params: {                    // Next.js dynamic route parameter object
            id: item.id.toString()     // Convert ID to string for URL parameter
          }
        }
      });
}

// Function to get specific post data by ID
// This function is used to fetch individual post content for dynamic pages
export function getPostData(id) {
    // Construct the full file path to the posts.json file
    const filePath = path.join(dataDir, 'posts.json');
    
    // Read the JSON file synchronously and get its content as a string
    const jsonString = fs.readFileSync(filePath, 'utf8');
    
    // Parse the JSON string into a JavaScript object/array
    const jsonObj = JSON.parse(jsonString);
    
    // Filter the posts array to find the post with matching ID
    // Convert both IDs to strings for proper comparison
    const objReturned = jsonObj.filter(obj => {
        return obj.id.toString() === id;
      });
      
      // Check if no post was found with the given ID
      if (objReturned.length === 0) {
        // Return a default "not found" object if post doesn't exist
        // This prevents the application from crashing when accessing non-existent posts
        return {
          id: id,                    // Return the requested ID
          title: 'Page Not found',   // Error title
          date: '',                  // Empty date
          contentHtml: 'Page Not found'  // Error content
        }
      } else {
        // Return the first (and should be only) matching post
        // Since IDs should be unique, this will be the correct post
        return objReturned[0];
      }
}