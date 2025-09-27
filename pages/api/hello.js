// API route handler for the /api/hello endpoint
// This is a Next.js API route that creates a REST endpoint
// It will be accessible at http://localhost:3000/api/hello
export default function handler(req, res) {
    // Set HTTP status code to 200 (OK) and return a JSON response
    // This is a simple API endpoint that returns a greeting message
    res.status(200).json({ text: 'Hello' });
}