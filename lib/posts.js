// Import Node.js built-in modules for file system operations and path handling
import fs from 'fs';        // File system module for reading files synchronously
import path from 'path';    // Path module for handling file and directory paths

// Import markdown processing libraries
import matter from 'gray-matter';  // Library for parsing frontmatter in markdown files
import remark from 'remark';       // Markdown processor
import html from 'remark-html';    // Plugin to convert markdown to HTML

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
    
    // Return the sorted array
    return jsonObj;
}

// Function to get all post IDs for dynamic routing
// This function is used by Next.js to generate static paths for dynamic routes
export function getAllPostIds() {
    // Read all file names in the posts directory
    // Using dataDir which points to the 'data' folder
    const fileNames = fs.readdirSync(dataDir);
   
    // Returns an array that looks like this:
    // [
    //   {
    //     params: {
    //       id: 'ssg-ssr'
    //     }
    //   },
    //   {
    //     params: {
    //       id: 'pre-rendering'
    //     }
    //   }
    // ]
    // Transform each file name into the format required by Next.js dynamic routing
    return fileNames.map((fileName) => {
      return {
        params: {
          // Remove the .md extension from the file name to get the post ID
          // This assumes all files in the directory are markdown files
          id: fileName.replace(/\.md$/, ''),
        },
      };
    });
}

// Function to get specific post data by ID
// This function is used to fetch individual post content for dynamic pages
export async function getPostData(id) {
    // Construct the full file path to the markdown file for the given post ID
    // Using dataDir which points to the 'data' folder
    const fullPath = path.join(dataDir, `${id}.md`);
    
    // Read the markdown file content synchronously as a UTF-8 string
    const fileContents = fs.readFileSync(fullPath, 'utf8');
   
    // Use gray-matter to parse the post metadata section (frontmatter)
    // gray-matter separates the YAML frontmatter from the markdown content
    const matterResult = matter(fileContents);
   
    // Use remark to convert markdown into HTML string
    // remark is a markdown processor that can transform markdown to HTML
    const processedContent = await remark()
      .use(html)  // Use the html plugin to convert markdown to HTML
      .process(matterResult.content);  // Process only the markdown content (without frontmatter)
    
    // Convert the processed content to a string
    const contentHtml = processedContent.toString();
   
    // Combine the data with the id and contentHtml
    // Return an object containing the post ID, HTML content, and all frontmatter data
    return {
      id,                    // The post ID from the URL parameter
      contentHtml,           // The HTML content generated from markdown
      ...matterResult.data,  // Spread all frontmatter properties (title, date, etc.)
    };
}