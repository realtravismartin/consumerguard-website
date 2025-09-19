// API endpoint for handling user authentication
export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    if (req.method === 'POST') {
      const { email, password, action } = req.body;

      if (action === 'login') {
        // Handle login
        if (!email || !password) {
          return res.status(400).json({
            success: false,
            error: 'Email and password are required'
          });
        }

        // Mock user data
        const user = {
          id: 'user_' + Date.now(),
          email: email,
          name: email.split('@')[0].replace(/[^a-zA-Z]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
          joinDate: '2024-01-15'
        };

        // Generate a simple token
        const token = Buffer.from(JSON.stringify({
          userId: user.id,
          email: user.email,
          exp: Date.now() + (24 * 60 * 60 * 1000)
        })).toString('base64');

        return res.status(200).json({
          success: true,
          message: 'Login successful',
          data: {
            user: user,
            token: token
          }
        });

      } else if (action === 'register') {
        // Handle registration
        const { firstName, lastName } = req.body;
        
        if (!email || !firstName || !lastName) {
          return res.status(400).json({
            success: false,
            error: 'Email, first name, and last name are required'
          });
        }

        const user = {
          id: 'user_' + Date.now(),
          email: email,
          firstName: firstName,
          lastName: lastName,
          name: `${firstName} ${lastName}`,
          joinDate: new Date().toISOString()
        };

        const tempPassword = Math.random().toString(36).slice(-8);

        return res.status(201).json({
          success: true,
          message: 'Account created successfully.',
          data: {
            user: user,
            tempPassword: tempPassword
          }
        });

      } else {
        return res.status(400).json({
          success: false,
          error: 'Invalid action'
        });
      }

    } else {
      return res.status(405).json({
        success: false,
        error: 'Method not allowed'
      });
    }

  } catch (error) {
    console.error('Auth API Error:', error);
    return res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
}
