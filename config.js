/**
 * M R LABS - NETLIFY DEPLOYMENT CONFIGURATION
 * ============================================
 * 
 * This file contains configuration guidance for deploying to Netlify.
 * 
 * NETLIFY SETUP INSTRUCTIONS:
 * ---------------------------
 * 
 * 1. CREATE NETLIFY.TOML (in project root):
 *    Copy this configuration:
 * 
 *    [build]
 *      publish = "."
 *      command = "echo 'No build required - static site'"
 * 
 *    [[redirects]]
 *      from = "/api/*"
 *      to = "/.netlify/functions/:splat"
 *      status = 200
 * 
 *    [[redirects]]
 *      from = "/*"
 *      to = "/index.html"
 *      status = 200
 * 
 * 2. CREATE NETLIFY FUNCTION (netlify/functions/contact.js):
 *    Create folder: netlify/functions/
 *    Create file: contact.js
 * 
 *    Example function:
 * 
 *    const { MongoClient } = require('mongodb');
 * 
 *    exports.handler = async (event, context) => {
 *      // Only allow POST
 *      if (event.httpMethod !== 'POST') {
 *        return {
 *          statusCode: 405,
 *          body: JSON.stringify({ error: 'Method not allowed' })
 *        };
 *      }
 * 
 *      try {
 *        const data = JSON.parse(event.body);
 *        
 *        // Validate input
 *        if (!data.name || !data.email || !data.subject || !data.message) {
 *          return {
 *            statusCode: 400,
 *            body: JSON.stringify({ error: 'All fields are required' })
 *          };
 *        }
 * 
 *        // Connect to MongoDB
 *        const client = new MongoClient(process.env.MONGODB_URI);
 *        await client.connect();
 *        const db = client.db('mrlabs');
 *        const collection = db.collection('contacts');
 * 
 *        // Insert message
 *        const result = await collection.insertOne({
 *          name: data.name,
 *          email: data.email,
 *          subject: data.subject,
 *          message: data.message,
 *          timestamp: data.timestamp || new Date().toISOString(),
 *          ip: event.headers['x-forwarded-for'] || 'unknown'
 *        });
 * 
 *        await client.close();
 * 
 *        return {
 *          statusCode: 200,
 *          body: JSON.stringify({ 
 *            success: true, 
 *            message: 'Message received successfully',
 *            id: result.insertedId 
 *          })
 *        };
 *      } catch (error) {
 *        console.error('Error:', error);
 *        return {
 *          statusCode: 500,
 *          body: JSON.stringify({ 
 *            success: false,
 *            error: 'Internal server error' 
 *          })
 *        };
 *      }
 *    };
 * 
 * 3. ENVIRONMENT VARIABLES IN NETLIFY:
 *    Go to: Site settings > Build & deploy > Environment variables
 *    Add: MONGODB_URI = your_mongodb_connection_string
 * 
 * 4. PACKAGE.JSON (for Netlify Functions dependencies):
 *    Create in project root:
 * 
 *    {
 *      "name": "mrlabs-functions",
 *      "version": "1.0.0",
 *      "dependencies": {
 *        "mongodb": "^6.0.0"
 *      }
 *    }
 * 
 * 5. GITHUB DEPLOYMENT:
 *    - Push code to GitHub repository
 *    - Connect repository to Netlify
 *    - Netlify will auto-deploy on every push
 * 
 * 6. TESTING:
 *    - Development: Run 'netlify dev' locally (requires Netlify CLI)
 *    - Production: Test on deployed Netlify URL
 * 
 * SECURITY NOTES:
 * ---------------
 * - Never commit MongoDB credentials to Git
 * - Use Netlify Environment Variables for secrets
 * - Backend validates all input
 * - Frontend validates before sending
 * - CORS is handled by Netlify
 * 
 * FILE STRUCTURE:
 * ---------------
 * /
 * ├── index.html          (Main HTML file)
 * ├── app.js              (React application)
 * ├── config.js           (This file - deployment docs)
 * ├── netlify.toml        (Netlify configuration - CREATE THIS)
 * ├── package.json        (Dependencies - CREATE THIS)
 * └── netlify/
 *     └── functions/
 *         └── contact.js  (Backend function - CREATE THIS)
 * 
 * API ENDPOINTS:
 * --------------
 * Development: http://localhost:8888/api/contact
 * Production:  https://your-site.netlify.app/.netlify/functions/contact
 *              (Also accessible via /api/contact with redirects)
 * 
 * The frontend automatically detects the environment and uses the correct URL.
 */

// This configuration object can be used if needed
const config = {
  apiEndpoints: {
    development: 'http://localhost:8888/api/contact',
    production: '/.netlify/functions/contact'
  },
  
  // Helper function to get current API URL
  getApiUrl: function() {
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
      return this.apiEndpoints.development;
    }
    return this.apiEndpoints.production;
  }
};

// Export for potential use (though not needed with current implementation)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = config;
}