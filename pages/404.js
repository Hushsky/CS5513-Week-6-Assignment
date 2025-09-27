// Custom 404 error page component
// This page is automatically shown when a user visits a non-existent route
// Next.js will automatically serve this page for any unmatched routes
export default function Custom404() {
    // Return a simple heading indicating the page was not found
    // This provides a better user experience than the default browser 404 page
    return <h1>404 - Page Not Found</h1>;
}