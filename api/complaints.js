// API endpoint for handling complaint submissions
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
      // Handle complaint submission
      const complaintData = req.body;
      
      // Validate required fields
      const requiredFields = ['firstName', 'lastName', 'email', 'businessName', 'complaintType', 'description'];
      const missingFields = requiredFields.filter(field => !complaintData[field]);
      
      if (missingFields.length > 0) {
        return res.status(400).json({
          success: false,
          error: `Missing required fields: ${missingFields.join(', ')}`
        });
      }

      // Generate complaint ID
      const complaintId = `CP-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`;
      
      // Create complaint object
      const complaint = {
        id: complaintId,
        ...complaintData,
        status: 'submitted',
        submittedDate: new Date().toISOString(),
        createdAt: new Date().toISOString()
      };

      // In a real application, you would save this to a database
      // For now, we'll just return a success response
      console.log('New complaint submitted:', complaint);

      // Send confirmation email (placeholder)
      // await sendConfirmationEmail(complaint);

      return res.status(201).json({
        success: true,
        message: 'Complaint submitted successfully',
        complaintId: complaintId,
        data: {
          id: complaintId,
          status: 'submitted',
          submittedDate: complaint.submittedDate
        }
      });

    } else if (req.method === 'GET') {
      // Handle getting complaints (for dashboard)
      const { userId, email } = req.query;
      
      if (!userId && !email) {
        return res.status(400).json({
          success: false,
          error: 'User ID or email is required'
        });
      }

      // Mock data for demo purposes
      const mockComplaints = [
        {
          id: 'CP-2024-001',
          businessName: 'TechCorp Solutions',
          type: 'Billing Issues',
          status: 'resolved',
          submittedDate: '2024-09-01T00:00:00.000Z',
          resolvedDate: '2024-09-10T00:00:00.000Z',
          amountInvolved: 1200,
          amountRecovered: 1200,
          fee: 120,
          description: 'Unauthorized charges on credit card for services not received.'
        },
        {
          id: 'CP-2024-002',
          businessName: 'QuickFix Repairs',
          type: 'Service Quality',
          status: 'in_progress',
          submittedDate: '2024-09-15T00:00:00.000Z',
          amountInvolved: 800,
          description: 'Poor quality repair work that caused additional damage to property.'
        },
        {
          id: 'CP-2024-003',
          businessName: 'Online Retailer Inc',
          type: 'Refund Issues',
          status: 'submitted',
          submittedDate: '2024-09-18T00:00:00.000Z',
          amountInvolved: 350,
          description: 'Defective product received, refund request denied multiple times.'
        }
      ];

      return res.status(200).json({
        success: true,
        data: mockComplaints
      });

    } else {
      return res.status(405).json({
        success: false,
        error: 'Method not allowed'
      });
    }

  } catch (error) {
    console.error('API Error:', error);
    return res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
}
