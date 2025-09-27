// Import date formatting functions from the date-fns library
// parseISO: converts an ISO 8601 date string to a Date object
// format: formats a Date object into a human-readable string
import { parseISO, format } from 'date-fns';
 
// Date component that formats and displays a date string
// Takes a dateString prop (should be in ISO 8601 format)
export default function Date({ dateString }) {
  // Parse the ISO date string into a JavaScript Date object
  // This handles dates like "2023-12-25T10:30:00.000Z"
  const date = parseISO(dateString);
  
  // Return a semantic <time> element with both machine-readable and human-readable formats
  return (
    <time dateTime={dateString}>  {/* dateTime attribute for accessibility and SEO */}
      {format(date, 'LLLL d, yyyy')}  {/* Format: "December 25, 2023" */}
    </time>
  );
}