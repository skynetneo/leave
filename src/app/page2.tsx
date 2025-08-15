import React from 'react';
import { motion } from 'framer-motion';
import { 
  Camera, Mic, Navigation, Shield, 
  Video, AlertTriangle, MapPin, Users 
} from 'lucide-react';

export default function App() {
  const fundingProgress = 75;
  const teamMembers = [
    { name: "Dr. Elena Rodriguez", role: "Computer Vision Lead", image: "https://placehold.co/300x300/1e40af/ffffff?text=ER" },
    { name: "Marcus Chen", role: "Drone Systems Engineer", image: "https://placehold.co/300x300/1e40af/ffffff?text=MC" },
    { name: "Aisha Johnson", role: "Human Rights Advocate", image: "https://placehold.co/300x300/1e40af/ffffff?text=AJ" },
    { name: "David Kim", role: "Audio Systems Specialist", image: "https://placehold.co/300x300/1e40af/ffffff?text=DK" }
  ];
  
  const perks = [
    { amount: 50, title: "Supporter", includes: "Digital thank you + Project updates" },
    { amount: 150, title: "Witness", includes: "All of above + Exclusive access to beta testing" },
    { amount: 500, title: "Guardian", includes: "All of above + Custom drone name in field deployment" },
    { amount: 2500, title: "Champion", includes: "All of above + Private demo session + Recognition in documentation" }
  ];

  return (
    <div className="font-sans bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-indigo-800 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full bg-[url('image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCI+PHJlY3Qgd2lkdGg9IjYwIiBoZWlnaHQ9IjYwIiBmaWxsPSJub25lIj48L3JlY3Q+PHBhdGggZD0iTSAwIDYwIEwgNjAgMCAiIHN0cm9rZT0iIzFhMzY2ZSIgc3Ryb2tlLXdpZHRoPSIxIj48L3BhdGg+PC9zdmc+')]"></div>
        </div>
        <div className="container mx-auto px-4 py-24 md:py-32 relative">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <span className="inline-block px-4 py-1 rounded-full bg-blue-500/30 text-blue-100 text-sm font-medium mb-4">
              Human Rights Technology Initiative
            </span>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Project Sentinel: Autonomous Accountability
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-10 max-w-3xl mx-auto">
              Crowdsourced drone network to monitor and document ICE operations using computer vision and audio verification
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-xl text-lg shadow-lg transition-all duration-300"
              >
                Back This Project
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/10 hover:bg-white/20 border-2 border-white text-white font-bold py-4 px-8 rounded-xl text-lg transition-all duration-300"
              >
                Learn How It Works
              </motion.button>
            </div>
            <div className="mt-12 flex flex-wrap justify-center gap-4 text-sm opacity-90">
              <div className="flex items-center">
                <Users className="mr-2" size={20} /> 2,348 supporters
              </div>
              <div className="flex items-center">
                <MapPin className="mr-2" size={20} /> 12 deployment zones
              </div>
              <div className="flex items-center">
                <AlertTriangle className="mr-2" size={20} /> 87 verified incidents
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full pt-[60%] relative">
                <img 
                  src="https://placehold.co/600x400/1e40af/ffffff?text=Documenting+Abuses" 
                  alt="Documenting ICE operations" 
                  className="absolute top-0 left-0 w-full h-full object-cover rounded-xl"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-orange-500 text-white p-4 rounded-xl shadow-lg">
                <Video size={24} />
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-6 text-gray-900">The Problem: Accountability Gap</h2>
              <p className="text-lg mb-6 text-gray-600">
                Every day, vulnerable individuals face potential rights violations during immigration enforcement operations. 
                Without independent oversight, these incidents often go undocumented and unverified.
              </p>
              <p className="text-lg mb-6 text-gray-600">
                Current monitoring methods are reactive, limited in scope, and vulnerable to obstruction. We need a 
                persistent, automated system that provides real-time verification while keeping communities safe.
              </p>
              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <Shield className="text-blue-600 mb-2" size={24} />
                  <p className="font-semibold">72%</p>
                  <p className="text-sm text-gray-600">of incidents lack third-party verification</p>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg">
                  <Navigation className="text-orange-600 mb-2" size={24} />
                  <p className="font-semibold">15 min</p>
                  <p className="text-sm text-gray-600">average response time for human monitors</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">How Sentinel Drones Create Accountability</h2>
            <p className="text-xl text-gray-600">
              Our autonomous system combines cutting-edge technology with human rights monitoring principles
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { step: 1, title: "Detection", icon: Camera, description: "Computer vision identifies ICE operations using vehicle recognition and uniform detection algorithms" },
              { step: 2, title: "Verification", icon: Mic, description: "Audio verification confirms operations through voice pattern recognition and public announcement monitoring" },
              { step: 3, title: "Documentation", icon: Video, description: "Encrypted recording with GPS timestamp creates verifiable evidence for human rights organizations" }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-shadow h-full">
                  <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                    <item.icon className="text-blue-600" size={24} />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Step {item.step}: {item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Technology That Makes a Difference</h2>
            <p className="text-xl text-gray-600">
              Purpose-built features designed specifically for ethical monitoring and community safety
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              { title: "Real-time Tracking", icon: Navigation, description: "Autonomous following maintains safe distance while documenting operations" },
              { title: "Audio Announcements", icon: Mic, description: "Pre-recorded messages in multiple languages announce monitoring presence" },
              { title: "Evidence Recording", icon: Video, description: "Encrypted, timestamped video with GPS coordinates for verification" },
              { title: "Privacy Safeguards", icon: Shield, description: "Automatic blurring of non-relevant individuals to protect privacy" }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start"
              >
                <div className="flex-shrink-0 bg-blue-100 rounded-full p-3 mr-5 mt-1">
                  <feature.icon className="text-blue-600" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">The Team Behind Sentinel</h2>
            <p className="text-xl text-gray-600">
              Experts in technology, human rights, and community advocacy working together
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="h-48 flex items-center justify-center bg-gray-200 border-2 border-dashed rounded-b-none">
                  <div className="w-full h-full" dangerouslySetInnerHTML={{ __html: member.image }} />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                  <p className="text-blue-600 mb-3">{member.role}</p>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => <span key={i}>★</span>)}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Funding */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="p-8 md:p-12">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-10"
              >
                <h2 className="text-3xl font-bold mb-4">Bring Sentinel to Communities</h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  Help us deploy the first 50 drones to monitor operations in high-risk areas
                </p>
              </motion.div>

              <div className="mb-8">
                <div className="flex justify-between mb-2">
                  <span className="text-lg font-semibold text-gray-700">$187,500 raised</span>
                  <span className="text-lg font-semibold text-gray-700">of $250,000 goal</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4">
                  <div 
                    className="bg-gradient-to-r from-blue-600 to-indigo-600 h-4 rounded-full" 
                    style={{ width: `${fundingProgress}%` }}
                  ></div>
                </div>
                <div className="flex justify-between mt-2 text-gray-600">
                  <span>375% funded</span>
                  <span>28 days left</span>
                </div>
              </div>

              <div className="grid md:grid-cols-4 gap-4 mb-10">
                {perks.map((perk, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-5 rounded-xl border ${
                      index === 0 
                        ? 'border-blue-600 bg-blue-50' 
                        : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-colors'
                    }`}
                  >
                    <div className="font-bold text-lg mb-2">${perk.amount}</div>
                    <div className="font-semibold mb-2">{perk.title}</div>
                    <div className="text-gray-600 text-sm">{perk.includes}</div>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button 
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-xl text-lg shadow-md"
                >
                  Back This Project
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex-1 bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-bold py-4 px-6 rounded-xl text-lg"
                >
                  See All Rewards
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Project Sentinel</h3>
              <p className="text-gray-400 mb-4">
                Autonomous drone network for human rights monitoring and community safety.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-1v1h1v-1zm0 2h-1v4h1v-4zm2-5h-1v9h1v-9zm2 1h-1v2h1v-2zm0 3h-1v1h1v-1zm0 2h-1v1h1v-1zm2-5h-1v6h1v-6zm3-1h-1v7h1v-7zm1 2h-1v1h1v-1z"/></svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.058-1.69-.072-4.949-.072zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Project</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white">How It Works</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Technology</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Team</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Roadmap</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Support</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white">FAQ</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Contact</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Terms of Service</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Newsletter</h4>
              <p className="text-gray-400 mb-4">Stay updated on our deployment progress</p>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="px-4 py-2 rounded-l-lg w-full text-gray-800 focus:outline-none"
                />
                <button className="bg-blue-600 hover:bg-blue-700 px-4 rounded-r-lg">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                </button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} Project Sentinel. All rights reserved. This is a human rights monitoring initiative.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}