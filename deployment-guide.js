/**
 * ═══════════════════════════════════════════════════════════════════════════
 * M R LABS - COMPLETE NETLIFY DEPLOYMENT GUIDE
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * Follow these steps to deploy your M R Labs website to Netlify with
 * MongoDB backend integration.
 * 
 * ═══════════════════════════════════════════════════════════════════════════
 * STEP 1: PREPARE YOUR PROJECT FILES
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * Your project should have these files:
 * ✓ index.html - Main HTML file (already exists)
 * ✓ app.js - React application (already exists)
 * ✓ config.js - Configuration docs (already exists)
 * 
 * You need to CREATE these files:
 * ☐ netlify.toml - Netlify configuration
 * ☐ package.json - Dependencies for Netlify Functions
 * ☐ netlify/functions/contact.js - Backend API function
 * 
 * ═══════════════════════════════════════════════════════════════════════════
 * STEP 2: CREATE netlify.toml
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * Create a file named 'netlify.toml' in your project root with this content:
 * 
[build]
  publish = "."
  command = "echo 'No build required - static site'"

# Redirect API calls to Netlify Functions
[[redirects]]
  from = "/api/*"
  to = "/.netlify/functions/:splat"
  status = 200

# SPA fallback
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
 * 
 * ═══════════════════════════════════════════════════════════════════════════
 * STEP 3: CREATE package.json
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * Create a file named 'package.json' in your project root:
 * 
{
  "name": "mrlabs-website",
  "version": "1.0.0",
  "description": "M R Labs - Innovation Beyond Boundaries",
  "main": "index.html",
  "scripts": {
    "dev": "netlify dev"
  },
  "dependencies": {
    "mongodb": "^6.3.0"
  },
  "devDependencies": {
    "netlify-cli": "^17.0.0"
  }
}
 * 
 * ═══════════════════════════════════════════════════════════════════════════
 * STEP 4: CREATE NETLIFY FUNCTION
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * 1. Create folder: netlify/functions/
 * 2. Create file: netlify/functions/contact.js
 * 3. Add this code:
 * 
const { MongoClient } = require('mongodb');

exports.handler = async (event, context) => {
  // Set CORS headers
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Content-Type': 'application/json'
  };

  // Handle preflight
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  // Only allow POST
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ success: false, error: 'Method not allowed' })
    };
  }

  try {
    // Parse request body
    const data = JSON.parse(event.body);
    
    // Validate required fields
    if (!data.name || !data.email || !data.subject || !data.message) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ 
          success: false, 
          error: 'All fields are required' 
        })
      };
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ 
          success: false, 
          error: 'Invalid email format' 
        })
      };
    }

    // Connect to MongoDB
    const client = new MongoClient(process.env.MONGODB_URI);
    await client.connect();
    
    const db = client.db('mrlabs');
    const collection = db.collection('contacts');

    // Insert contact message
    const result = await collection.insertOne({
      name: data.name.trim(),
      email: data.email.trim().toLowerCase(),
      subject: data.subject.trim(),
      message: data.message.trim(),
      timestamp: data.timestamp || new Date().toISOString(),
      submittedAt: new Date(),
      ip: event.headers['x-forwarded-for'] || event.headers['client-ip'] || 'unknown',
      userAgent: event.headers['user-agent'] || 'unknown'
    });

    await client.close();

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ 
        success: true, 
        message: 'Message received successfully',
        id: result.insertedId.toString()
      })
    };

  } catch (error) {
    console.error('Error processing contact form:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ 
        success: false,
        error: 'Internal server error. Please try again later.' 
      })
    };
  }
};
 * 
 * ═══════════════════════════════════════════════════════════════════════════
 * STEP 5: SETUP MONGODB
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * 1. Create a MongoDB Atlas account (free): https://www.mongodb.com/cloud/atlas
 * 2. Create a new cluster
 * 3. Create a database named 'mrlabs'
 * 4. Create a collection named 'contacts'
 * 5. Get your connection string:
 *    - Click "Connect" on your cluster
 *    - Choose "Connect your application"
 *    - Copy the connection string
 *    - Replace <password> with your database password
 *    - Example: mongodb+srv://user:password@cluster.mongodb.net/mrlabs
 * 
 * ═══════════════════════════════════════════════════════════════════════════
 * STEP 6: PUSH TO GITHUB
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * 1. Initialize git repository:
 *    git init
 * 
 * 2. Create .gitignore file with:
 *    node_modules/
 *    .env
 *    .netlify/
 *    .DS_Store
 * 
 * 3. Add and commit files:
 *    git add .
 *    git commit -m "Initial commit - M R Labs website"
 * 
 * 4. Create GitHub repository and push:
 *    git remote add origin https://github.com/yourusername/mrlabs.git
 *    git branch -M main
 *    git push -u origin main
 * 
 * ═══════════════════════════════════════════════════════════════════════════
 * STEP 7: DEPLOY ON NETLIFY
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * 1. Go to: https://app.netlify.com/
 * 2. Click "Add new site" > "Import an existing project"
 * 3. Connect to GitHub and select your repository
 * 4. Configure build settings:
 *    - Build command: (leave empty or use default)
 *    - Publish directory: .
 * 5. Click "Deploy site"
 * 
 * ═══════════════════════════════════════════════════════════════════════════
 * STEP 8: CONFIGURE ENVIRONMENT VARIABLES
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * 1. In Netlify dashboard, go to: Site settings > Environment variables
 * 2. Add new variable:
 *    - Key: MONGODB_URI
 *    - Value: your_mongodb_connection_string
 * 3. Save the variable
 * 4. Trigger a new deployment for changes to take effect
 * 
 * ═══════════════════════════════════════════════════════════════════════════
 * STEP 9: TEST YOUR DEPLOYMENT
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * 1. Visit your Netlify URL (e.g., https://your-site-name.netlify.app)
 * 2. Navigate to the Contact page
 * 3. Fill out and submit the contact form
 * 4. Check for success message
 * 5. Verify the message appears in your MongoDB collection
 * 6. Test all tools: Calculator, Quadratic Solver, Matrix Operations
 * 7. Test navigation and responsive design
 * 
 * ═══════════════════════════════════════════════════════════════════════════
 * STEP 10: CUSTOM DOMAIN (OPTIONAL)
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * 1. In Netlify: Site settings > Domain management
 * 2. Click "Add custom domain"
 * 3. Follow instructions to configure DNS
 * 4. Netlify provides free SSL certificates
 * 
 * ═══════════════════════════════════════════════════════════════════════════
 * LOCAL DEVELOPMENT
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * To test locally with Netlify Functions:
 * 
 * 1. Install Netlify CLI:
 *    npm install -g netlify-cli
 * 
 * 2. Create .env file in project root:
 *    MONGODB_URI=your_mongodb_connection_string
 * 
 * 3. Run local dev server:
 *    netlify dev
 * 
 * 4. Open browser to: http://localhost:8888
 * 
 * The app will automatically use localhost:8888 for API calls.
 * 
 * ═══════════════════════════════════════════════════════════════════════════
 * TROUBLESHOOTING
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * Contact form not working:
 * ✓ Check environment variable is set correctly
 * ✓ Check MongoDB connection string format
 * ✓ Check MongoDB IP whitelist (allow all: 0.0.0.0/0)
 * ✓ Check Netlify function logs in dashboard
 * ✓ Check browser console for errors
 * 
 * Build failures:
 * ✓ Ensure package.json exists
 * ✓ Check netlify.toml syntax
 * ✓ Check function file location: netlify/functions/contact.js
 * 
 * ═══════════════════════════════════════════════════════════════════════════
 * SECURITY CHECKLIST
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * ✓ Never commit .env files to Git
 * ✓ Use environment variables for all secrets
 * ✓ MongoDB connection string is only in Netlify environment
 * ✓ Input validation on both frontend and backend
 * ✓ CORS properly configured
 * ✓ Rate limiting (consider adding to Netlify Function)
 * ✓ HTTPS enabled automatically by Netlify
 * 
 * ═══════════════════════════════════════════════════════════════════════════
 * CONTINUOUS DEPLOYMENT
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * Once connected, Netlify automatically:
 * ✓ Deploys on every push to main branch
 * ✓ Creates preview deployments for pull requests
 * ✓ Provides deploy previews with unique URLs
 * ✓ Rolls back to previous versions if needed
 * 
 * ═══════════════════════════════════════════════════════════════════════════
 * CONGRATULATIONS!
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * Your M R Labs website is now production-ready and deployed on Netlify
 * with serverless backend functions and MongoDB integration!
 * 
 * For support, visit: https://docs.netlify.com/
 * 
 * ═══════════════════════════════════════════════════════════════════════════
 */

// This file is for documentation purposes only and is not executed
// All deployment instructions are contained in the comments above