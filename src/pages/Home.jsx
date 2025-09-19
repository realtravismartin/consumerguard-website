import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Shield, CheckCircle, Users, Clock } from 'lucide-react';

function Home() {
  return (
    <>
      {/* Hero Section */}
      <section id="home" className="bg-gradient-to-br from-blue-700 to-blue-400 min-h-screen flex items-center relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute top-0 right-0 w-full h-full">
          <div className="absolute top-20 right-20 w-40 h-40 rounded-full bg-white/10"></div>
          <div className="absolute bottom-40 left-20 w-60 h-60 rounded-full bg-white/5"></div>
        </div>
        
        <div className="container mx-auto px-4 py-16">
          <div className="flex flex-col lg:flex-row items-center">
            {/* Left Content */}
            <motion.div 
              className="w-full lg:w-1/2 lg:pr-16 mb-12 lg:mb-0"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
                Get Your Money Back
              </h1>
              <p className="text-lg text-white/90 mb-8 max-w-lg">
                We fight for your consumer rights. Submit a complaint against any business and we'll work to resolve it. You only pay when we succeed - maximum $397 or 10% of your claim, whichever is less.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link 
                  to="/submit-complaint"
                  className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-center"
                >
                  Submit Your Complaint
                </Link>
                <Link 
                  to="/login"
                  className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors text-center"
                >
                  Track Your Case
                </Link>
              </div>

              <div className="flex items-center space-x-6 text-white/80">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5" />
                  <span className="text-sm">No Win, No Fee</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Shield className="w-5 h-5" />
                  <span className="text-sm">100% Secure</span>
                </div>
              </div>
            </motion.div>

            {/* Right Content - Illustration */}
            <motion.div 
              className="w-full lg:w-1/2"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="relative mx-auto flex justify-center">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-md">
                  <Shield className="w-24 h-24 text-white mx-auto mb-6" />
                  <h3 className="text-2xl font-bold text-white text-center mb-4">
                    Consumer Protection
                  </h3>
                  <p className="text-white/80 text-center">
                    Professional advocacy for your consumer rights with transparent pricing and guaranteed results.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Simple, transparent process to get your consumer issues resolved
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">Submit Your Complaint</h3>
              <p className="text-gray-600">
                Tell us about your issue with any business. Provide details about what happened and what resolution you're seeking.
              </p>
            </motion.div>

            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-blue-600">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">We Take Action</h3>
              <p className="text-gray-600">
                Our team of consumer advocates will work directly with the business to resolve your complaint professionally and efficiently.
              </p>
            </motion.div>

            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-blue-600">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">Get Results</h3>
              <p className="text-gray-600">
                When we successfully resolve your case, you pay our fee. If we can't help, you pay nothing. It's that simple.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Transparent Pricing
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              You only pay when we succeed in resolving your complaint
            </p>
          </motion.div>

          <motion.div
            className="max-w-md mx-auto bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Success-Based Fee</h3>
            <div className="text-4xl font-bold text-blue-600 mb-2">10%</div>
            <p className="text-gray-600 mb-6">
              of your claim amount or <strong>$397 maximum</strong>, whichever is less
            </p>
            <div className="space-y-3 text-left">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span>No upfront costs</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span>No hidden fees</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span>Pay only when we win</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-blue-600">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center text-white">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Users className="w-12 h-12 mx-auto mb-4" />
              <div className="text-4xl font-bold mb-2">1000+</div>
              <p className="text-blue-100">Cases Resolved</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Clock className="w-12 h-12 mx-auto mb-4" />
              <div className="text-4xl font-bold mb-2">7</div>
              <p className="text-blue-100">Average Days to Resolution</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <CheckCircle className="w-12 h-12 mx-auto mb-4" />
              <div className="text-4xl font-bold mb-2">85%</div>
              <p className="text-blue-100">Success Rate</p>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
