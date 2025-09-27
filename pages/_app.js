// Import global CSS styles that will be applied to all pages
// This file is the root component that wraps all pages in the Next.js application
import '../styles/global.css';
 
// App component is the root component that wraps all pages
// This component receives all page components and their props
export default function App({ Component, pageProps }) {
  // Render the current page component with its props
  // Component will be the specific page being rendered (e.g., Home, Post, etc.)
  // pageProps contains the props passed to that page component
  return <Component {...pageProps} />;
}