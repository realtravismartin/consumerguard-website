import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  User, 
  FileText, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  XCircle,
  Plus,
  Calendar,
  DollarSign,
  MessageSquare,
  LogOut,
  CreditCard
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import PaymentModal from '@/components/PaymentModal';

function Dashboard() {
  const { user, logout } = useAuth();
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  const [complaints, setComplaints] = useState([
    {
      id: 'CP-2024-001',
      businessName: 'TechCorp Solutions',
      type: 'Billing Issues',
      status: 'resolved',
      submittedDate: '2024-09-01',
      resolvedDate: '2024-09-10',
      amountInvolved: 1200,
      amountRecovered: 1200,
      fee: 120,
      feePaid: true,
      description: 'Unauthorized charges on credit card for services not received.',
      customerEmail: user?.email,
      customerName: user?.name
    },
    {
      id: 'CP-2024-002',
      businessName: 'QuickFix Repairs',
      type: 'Service Quality',
      status: 'resolved',
      submittedDate: '2024-09-15',
      resolvedDate: '2024-09-18',
      amountInvolved: 800,
      amountRecovered: 750,
      fee: 75,
      feePaid: false,
      description: 'Poor quality repair work that caused additional damage to property.',
      customerEmail: user?.email,
      customerName: user?.name
    },
    {
      id: 'CP-2024-003',
      businessName: 'Online Retailer Inc',
      type: 'Refund Issues',
      status: 'in_progress',
      submittedDate: '2024-09-18',
      amountInvolved: 350,
      description: 'Defective product received, refund request denied multiple times.',
      customerEmail: user?.email,
      customerName: user?.name
    }
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'resolved':
        return 'text-green-600 bg-green-100';
      case 'in_progress':
        return 'text-blue-600 bg-blue-100';
      case 'submitted':
        return 'text-yellow-600 bg-yellow-100';
      case 'unresolved':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'resolved':
        return <CheckCircle className="w-5 h-5" />;
      case 'in_progress':
        return <Clock className="w-5 h-5" />;
      case 'submitted':
        return <AlertCircle className="w-5 h-5" />;
      case 'unresolved':
        return <XCircle className="w-5 h-5" />;
      default:
        return <FileText className="w-5 h-5" />;
    }
  };

  const formatStatus = (status) => {
    switch (status) {
      case 'resolved':
        return 'Resolved';
      case 'in_progress':
        return 'In Progress';
      case 'submitted':
        return 'Under Review';
      case 'unresolved':
        return 'Unresolved';
      default:
        return 'Unknown';
    }
  };

  const handlePayment = (complaint) => {
    setSelectedComplaint(complaint);
    setShowPaymentModal(true);
  };

  const handlePaymentSuccess = (complaintId, feeAmount) => {
    setComplaints(prev => prev.map(complaint => 
      complaint.id === complaintId 
        ? { ...complaint, feePaid: true, fee: feeAmount }
        : complaint
    ));
  };

  const totalRecovered = complaints
    .filter(c => c.status === 'resolved')
    .reduce((sum, c) => sum + (c.amountRecovered || 0), 0);

  const totalFees = complaints
    .filter(c => c.status === 'resolved' && c.feePaid)
    .reduce((sum, c) => sum + (c.fee || 0), 0);

  const pendingPayments = complaints
    .filter(c => c.status === 'resolved' && !c.feePaid)
    .reduce((sum, c) => sum + Math.min((c.amountRecovered || 0) * 0.1, 397), 0);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600 mt-1">Welcome back, {user?.name || 'User'}</p>
          </div>
          <div className="flex space-x-4">
            <Link
              to="/submit-complaint"
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4 mr-2" />
              New Complaint
            </Link>
            <button
              onClick={logout}
              className="flex items-center px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-xl shadow-sm p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Complaints</p>
                <p className="text-2xl font-bold text-gray-900">{complaints.length}</p>
              </div>
              <FileText className="w-8 h-8 text-blue-600" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white rounded-xl shadow-sm p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Resolved Cases</p>
                <p className="text-2xl font-bold text-green-600">
                  {complaints.filter(c => c.status === 'resolved').length}
                </p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-xl shadow-sm p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Amount Recovered</p>
                <p className="text-2xl font-bold text-green-600">${totalRecovered.toLocaleString()}</p>
              </div>
              <DollarSign className="w-8 h-8 text-green-600" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white rounded-xl shadow-sm p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  {pendingPayments > 0 ? 'Pending Payment' : 'Total Fees Paid'}
                </p>
                <p className={`text-2xl font-bold ${pendingPayments > 0 ? 'text-orange-600' : 'text-blue-600'}`}>
                  ${pendingPayments > 0 ? pendingPayments.toLocaleString() : totalFees.toLocaleString()}
                </p>
              </div>
              <DollarSign className={`w-8 h-8 ${pendingPayments > 0 ? 'text-orange-600' : 'text-blue-600'}`} />
            </div>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Complaints List */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-xl shadow-sm"
            >
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Your Complaints</h2>
              </div>
              <div className="divide-y divide-gray-200">
                {complaints.map((complaint, index) => (
                  <motion.div
                    key={complaint.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                    className="p-6 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900">{complaint.businessName}</h3>
                        <p className="text-sm text-gray-600">Case #{complaint.id}</p>
                      </div>
                      <div className={`flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(complaint.status)}`}>
                        {getStatusIcon(complaint.status)}
                        <span>{formatStatus(complaint.status)}</span>
                      </div>
                    </div>
                    
                    <p className="text-gray-700 mb-3 text-sm">{complaint.description}</p>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Type:</span>
                        <span className="ml-2 font-medium">{complaint.type}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Amount:</span>
                        <span className="ml-2 font-medium">${complaint.amountInvolved.toLocaleString()}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Submitted:</span>
                        <span className="ml-2 font-medium">{new Date(complaint.submittedDate).toLocaleDateString()}</span>
                      </div>
                      {complaint.resolvedDate && (
                        <div>
                          <span className="text-gray-600">Resolved:</span>
                          <span className="ml-2 font-medium">{new Date(complaint.resolvedDate).toLocaleDateString()}</span>
                        </div>
                      )}
                    </div>

                    {complaint.status === 'resolved' && (
                      <div className="mt-3">
                        {complaint.feePaid ? (
                          <div className="p-3 bg-green-50 rounded-lg">
                            <div className="flex justify-between text-sm">
                              <span className="text-green-700">Amount Recovered:</span>
                              <span className="font-semibold text-green-700">${complaint.amountRecovered.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-green-700">Service Fee Paid:</span>
                              <span className="font-semibold text-green-700">${complaint.fee.toLocaleString()}</span>
                            </div>
                          </div>
                        ) : (
                          <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                            <div className="flex justify-between items-center">
                              <div>
                                <div className="flex justify-between text-sm mb-1">
                                  <span className="text-orange-700">Amount Recovered:</span>
                                  <span className="font-semibold text-orange-700">${complaint.amountRecovered.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                  <span className="text-orange-700">Service Fee Due:</span>
                                  <span className="font-semibold text-orange-700">
                                    ${Math.min(complaint.amountRecovered * 0.1, 397).toFixed(2)}
                                  </span>
                                </div>
                              </div>
                              <button
                                onClick={() => handlePayment(complaint)}
                                className="ml-4 flex items-center px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                              >
                                <CreditCard className="w-4 h-4 mr-1" />
                                Pay Now
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-white rounded-xl shadow-sm p-6"
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{user?.name || 'User'}</h3>
                  <p className="text-sm text-gray-600">{user?.email}</p>
                </div>
              </div>
              <div className="text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span>Member since {user?.joinDate ? new Date(user.joinDate).toLocaleDateString() : 'Recently'}</span>
                </div>
              </div>
            </motion.div>

            {/* Payment Status */}
            {pendingPayments > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="bg-orange-50 border border-orange-200 rounded-xl p-6"
              >
                <h3 className="font-semibold text-orange-900 mb-2">Payment Required</h3>
                <p className="text-sm text-orange-800 mb-4">
                  You have ${pendingPayments.toFixed(2)} in pending service fees for successfully resolved cases.
                </p>
                <p className="text-xs text-orange-700">
                  Click "Pay Now" on resolved cases above to complete payment.
                </p>
              </motion.div>
            )}

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="bg-white rounded-xl shadow-sm p-6"
            >
              <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Link
                  to="/submit-complaint"
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Plus className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700">Submit New Complaint</span>
                </Link>
                <button className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors w-full text-left">
                  <MessageSquare className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">Contact Support</span>
                </button>
              </div>
            </motion.div>

            {/* Help Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="bg-blue-50 border border-blue-200 rounded-xl p-6"
            >
              <h3 className="font-semibold text-blue-900 mb-2">Need Help?</h3>
              <p className="text-sm text-blue-800 mb-4">
                Our support team is here to help you with any questions about your complaints.
              </p>
              <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                Contact Support →
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        complaint={selectedComplaint}
        onPaymentSuccess={handlePaymentSuccess}
      />
    </div>
  );
}

export default Dashboard;
