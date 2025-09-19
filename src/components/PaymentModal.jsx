import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CreditCard, DollarSign, Shield, CheckCircle, AlertCircle } from 'lucide-react';

const PaymentModal = ({ isOpen, onClose, complaint, onPaymentSuccess }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [paymentError, setPaymentError] = useState('');

  // Calculate fee: 10% of amount recovered or $397, whichever is less
  const feeAmount = Math.min(complaint?.amountRecovered * 0.1, 397);
  const feePercentage = ((feeAmount / complaint?.amountRecovered) * 100).toFixed(1);

  const handlePayment = async () => {
    setIsProcessing(true);
    setPaymentError('');

    try {
      // Create payment intent
      const response = await fetch('/api/payment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: 'create_payment_link',
          complaintId: complaint.id,
          amountRecovered: complaint.amountRecovered,
          customerEmail: complaint.customerEmail,
          customerName: complaint.customerName
        }),
      });

      const result = await response.json();

      if (result.success) {
        // In a real application, redirect to Stripe Checkout
        // For demo purposes, simulate successful payment
        setTimeout(() => {
          setPaymentSuccess(true);
          setIsProcessing(false);
          
          // Call success callback after a delay
          setTimeout(() => {
            onPaymentSuccess(complaint.id, feeAmount);
            onClose();
          }, 2000);
        }, 2000);
      } else {
        throw new Error(result.error);
      }
    } catch (error) {
      setPaymentError(error.message || 'Payment failed. Please try again.');
      setIsProcessing(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white rounded-2xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">
              {paymentSuccess ? 'Payment Successful!' : 'Service Fee Payment'}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="p-6">
            {paymentSuccess ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center"
              >
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Payment Completed Successfully!
                </h3>
                <p className="text-gray-600 mb-4">
                  Thank you for using our service. Your payment of ${feeAmount.toFixed(2)} has been processed.
                </p>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-green-800 text-sm">
                    Case #{complaint?.id} is now fully resolved and closed.
                  </p>
                </div>
              </motion.div>
            ) : (
              <>
                {/* Case Summary */}
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <h3 className="font-semibold text-gray-900 mb-2">Case Summary</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Case ID:</span>
                      <span className="font-medium">{complaint?.id}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Business:</span>
                      <span className="font-medium">{complaint?.businessName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Amount Recovered:</span>
                      <span className="font-medium text-green-600">
                        ${complaint?.amountRecovered?.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Fee Breakdown */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                  <div className="flex items-start space-x-3">
                    <Shield className="w-6 h-6 text-blue-600 mt-1" />
                    <div className="flex-1">
                      <h4 className="font-semibold text-blue-900 mb-2">Service Fee Breakdown</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-blue-800">Fee Rate:</span>
                          <span className="font-medium">{feePercentage}% of recovery</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-blue-800">Maximum Fee:</span>
                          <span className="font-medium">$397</span>
                        </div>
                        <div className="flex justify-between border-t border-blue-200 pt-2">
                          <span className="text-blue-800 font-semibold">Your Fee:</span>
                          <span className="font-bold text-lg">${feeAmount.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Payment Error */}
                {paymentError && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                    <div className="flex items-start space-x-3">
                      <AlertCircle className="w-6 h-6 text-red-600 mt-1" />
                      <div>
                        <h4 className="font-semibold text-red-900 mb-1">Payment Error</h4>
                        <p className="text-red-800 text-sm">{paymentError}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Payment Button */}
                <button
                  onClick={handlePayment}
                  disabled={isProcessing}
                  className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {isProcessing ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>Processing Payment...</span>
                    </>
                  ) : (
                    <>
                      <CreditCard className="w-5 h-5" />
                      <span>Pay ${feeAmount.toFixed(2)} Now</span>
                    </>
                  )}
                </button>

                {/* Security Notice */}
                <div className="mt-4 text-center">
                  <p className="text-xs text-gray-500">
                    🔒 Secure payment powered by Stripe. Your payment information is encrypted and secure.
                  </p>
                </div>

                {/* Terms */}
                <div className="mt-4 text-xs text-gray-500 text-center">
                  By proceeding with payment, you agree to our terms of service and acknowledge that this fee is for the successful resolution of your complaint.
                </div>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default PaymentModal;
