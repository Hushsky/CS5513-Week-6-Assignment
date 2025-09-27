// Import Next.js components and modules
import Head from 'next/head';                    // Component for modifying the document <head>
import Image from 'next/image';                  // Optimized image component from Next.js
import styles from './layout.module.css';        // CSS module for layout-specific styles
import utilStyles from '../styles/utils.module.css'; // CSS module for utility classes
import Link from 'next/link';                    // Component for client-side navigation
 
// Define constants for the website
const name = 'Hoang Cao';                        // Author/owner name displayed on the site
export const siteTitle = 'Next.js Sample Website'; // Site title used in metadata and SEO
 
// Main layout component that wraps all pages
// Receives children (page content) and home (boolean indicating if it's the home page)
export default function Layout({ children, home }) {
  return (
    // Main container div with layout-specific CSS classes
    <div className={styles.container}>
      {/* Head component for managing document metadata */}
      <Head>
        {/* Set the favicon (icon that appears in browser tab) */}
        <link rel="icon" href="/favicon.ico" />
        
        {/* Meta description for SEO - describes what the page is about */}
        <meta
          name="description"
          content="Learn how to build a personal website using Next.js"
        />
        
        {/* Open Graph image for social media sharing (Facebook, LinkedIn, etc.) */}
        {/* This generates a dynamic image with the site title using Vercel's OG image service */}
        <meta
          property="og:image"
          content={`https://og-image.vercel.app/${encodeURI(
            siteTitle,  // URL encode the site title to make it safe for URLs
          )}.png?theme=light&md=0&fontSize=75px&images=https%3A%2F%2Fassets.vercel.com%2Fimage%2Fupload%2Ffront%2Fassets%2Fdesign%2Fnextjs-black-logo.svg`}
        />
        
        {/* Open Graph title for social media sharing */}
        <meta name="og:title" content={siteTitle} />
        
        {/* Twitter Card meta tag for Twitter sharing */}
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      {/* Header section with different layouts for home vs other pages */}
      <header className={styles.header}>
        {/* Conditional rendering based on whether this is the home page */}
        {home ? (
          // Home page header layout - larger and more prominent
          <>
            {/* Profile image for home page - using Dog.png */}
            <Image
              priority  // Tells Next.js this image should be loaded with high priority
              src="/Image/Dog.png"  // Path to the profile image
              className={utilStyles.borderCircle}  // CSS class for circular border
              height={144}  // Fixed height in pixels
              width={144}   // Fixed width in pixels
              alt=""  // Empty alt text since this is decorative
            />
            {/* Main heading for home page - larger size */}
            <h1 className={utilStyles.heading2Xl}>{name}</h1>
          </>
        ) : (
          // Other pages header layout - smaller and clickable to go home
          <>
            {/* Clickable profile image that links back to home page */}
            <Link href="/">
              <Image
                priority  // High priority loading for this image
                src="/Image/cat.jpg"  // Different image for non-home pages
                className={utilStyles.borderCircle}  // Same circular styling
                height={144}  // Same dimensions as home page
                width={144}
                alt=""  // Empty alt text for decorative image
              />
            </Link>
            {/* Smaller heading that's also a link back to home */}
            <h2 className={utilStyles.headingLg}>
              <Link href="/" className={utilStyles.colorInherit}>
                {name}
              </Link>
            </h2>
          </>
        )}
      </header>
      {/* Main content area where page-specific content is rendered */}
      <main>{children}</main>
      
      {/* Back to home link - only shown on non-home pages */}
      {!home && (
        <div className={styles.backToHome}>
          {/* Link back to the home page with left arrow indicator */}
          <Link href="/">← Back to home</Link>
        </div>
      )}
    </div>
  );
}