// API endpoint for handling Stripe payments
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
      const { action, complaintId, amountRecovered, customerEmail, customerName } = req.body;

      if (action === 'create_payment_intent') {
        // Calculate fee: 10% of amount recovered or $397, whichever is less
        const feeAmount = Math.min(Math.round(amountRecovered * 0.1 * 100), 39700); // Convert to cents
        
        // In a real application, you would use the Stripe SDK
        // For now, we'll return a mock payment intent
        const mockPaymentIntent = {
          id: 'pi_' + Date.now(),
          client_secret: 'pi_' + Date.now() + '_secret_mock',
          amount: feeAmount,
          currency: 'usd',
          status: 'requires_payment_method'
        };

        return res.status(200).json({
          success: true,
          data: {
            paymentIntent: mockPaymentIntent,
            feeAmount: feeAmount / 100, // Convert back to dollars for display
            maxFee: 397
          }
        });

      } else if (action === 'create_payment_link') {
        // Create a payment link for the service fee
        const feeAmount = Math.min(Math.round(amountRecovered * 0.1 * 100), 39700);
        
        // Mock payment link (in production, use Stripe's create_payment_link)
        const mockPaymentLink = {
          id: 'plink_' + Date.now(),
          url: `https://checkout.stripe.com/pay/cs_test_${Date.now()}#fidkdWxOYHwnPyd1blpxYHZxWjA0VGxhYmhfNGJLMGJhNkJKYWJMNjJfZGNfVkNfVGNGZkNfVjJHNHxnaiJ9`,
          amount: feeAmount,
          currency: 'usd'
        };

        return res.status(200).json({
          success: true,
          data: {
            paymentLink: mockPaymentLink,
            feeAmount: feeAmount / 100
          }
        });

      } else if (action === 'confirm_payment') {
        // Handle payment confirmation
        const { paymentIntentId } = req.body;
        
        // In a real application, you would verify the payment with Stripe
        // For demo purposes, we'll simulate a successful payment
        
        return res.status(200).json({
          success: true,
          message: 'Payment confirmed successfully',
          data: {
            paymentIntentId: paymentIntentId,
            status: 'succeeded',
            paidAt: new Date().toISOString()
          }
        });

      } else {
        return res.status(400).json({
          success: false,
          error: 'Invalid action'
        });
      }

    } else if (req.method === 'GET') {
      // Handle payment status check
      const { paymentIntentId } = req.query;
      
      if (!paymentIntentId) {
        return res.status(400).json({
          success: false,
          error: 'Payment intent ID is required'
        });
      }

      // Mock payment status (in production, retrieve from Stripe)
      const mockPaymentStatus = {
        id: paymentIntentId,
        status: 'succeeded',
        amount: 39700,
        currency: 'usd',
        created: Date.now()
      };

      return res.status(200).json({
        success: true,
        data: mockPaymentStatus
      });

    } else {
      return res.status(405).json({
        success: false,
        error: 'Method not allowed'
      });
    }

  } catch (error) {
    console.error('Payment API Error:', error);
    return res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
}
