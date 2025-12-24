# **App Name**: Liminal Threads

## Core Features:

- Product Display: Display t-shirts with available size, color and graphic options, pulling data from a central configuration object.
- Variant Selection: Allow users to select size, color, and graphic options for each t-shirt.
- Stripe Checkout Integration: Integrate Stripe Checkout for processing payments; redirect users to success or failure pages based on payment status (one product per session).
- Dynamic Content Management: Centralized configuration object to manage dynamic text for the footer, about us, hero section, and homepage.
- Image Storage: Store product, hero, and logo images in Firebase Object Storage and reference them in the application.
- Order Tracking and Inventory Update: Update the inventory table and orders table on successful Stripe checkout using a serverless function and webhook.
- AI-Powered Tag Suggestion: Suggest relevant tags for each product using a generative AI tool based on the product description and attributes to improve discoverability.

## Style Guidelines:

- Primary color: Deep blue (#325288) to evoke trust and modernity.
- Background color: Very light gray (#F0F2F5) to create a clean and spacious feel.
- Accent color: Soft peach (#E5989B) for a subtle highlight on key interactive elements.
- Body and headline font: 'Inter' sans-serif for a modern, neutral feel.
- Use simple line icons for navigation and product details.
- Employ a grid-based layout to ensure consistent spacing and alignment of content.  Maximize the use of whitespace.
- Use subtle fade-in effects and smooth transitions on page load and navigation.