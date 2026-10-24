"use client"

import { motion } from "framer-motion"
import { FileText, Shield, Users, CreditCard, AlertTriangle, CheckCircle, BookOpen, Scale, Lock, Eye, Camera, Calendar } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const termsSection = [
  {
    id: "general",
    title: "General Terms & Conditions",
    icon: Scale,
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-gradient-to-br from-blue-50 to-cyan-50",
    content: [
      "DreamSkates Academy reserves all right to adjust, reschedule, or cancel outdoor sessions due to adverse weather (e.g. rain/lightning warning in Singapore) to guarantee student safety.",
      "Governing law: This Agreement shall be governed by and construed in accordance with the laws of the Republic of Singapore.",
      "Safety Protocol: Full protective gear (helmet, wrist guards, elbow & knee pads) is compulsory for all training sessions.",
      "Intellectual Property: DreamSkates Academy retains all rights to its training curriculum, branding, and instructional materials.",
    ],
  },
  {
    id: "refunds",
    title: "Fees & Cancellation Policy",
    icon: CreditCard,
    color: "from-emerald-500 to-green-500",
    bgColor: "bg-gradient-to-br from-emerald-50 to-green-50",
    content: [
      "All lesson package fees are payable in Singapore Dollars (SGD) prior to commencement of training.",
      "Missed classes due to rain or bad weather will be provided with replacement/make-up sessions.",
      "Advance notice of at least 24 hours is required for session rescheduling.",
    ],
  },
  {
    id: "privacy",
    title: "Privacy & Indemnity Policy",
    icon: Shield,
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-gradient-to-br from-purple-50 to-pink-50",
    content: [
      "We collect student contact and medical details solely for training safety and class coordination in Singapore.",
      "All students/parents are required to sign the standard Student Registration & Indemnity Form prior to starting.",
      "Photos and videos captured during classes may be used for educational and promotional media under @dreamskatesacademy unless parents explicitly request exclusion.",
      "Personal data is managed in compliance with Singapore Personal Data Protection Act (PDPA) standards.",
    ],
  },
]

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"></div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <Badge className="mb-6 bg-white/80 backdrop-blur-sm border border-gray-200 text-gray-700 px-6 py-2 text-lg shadow-lg">
            <BookOpen className="w-4 h-4 mr-2" />
            Legal Policies • Singapore
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-blue-700 to-cyan-600 bg-clip-text text-transparent">
            Terms & Policies
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Transparent, safe, and progressive policies for every skater at DreamSkates Academy Singapore (UEN: 53497280B).
          </p>
        </div>
      </section>


      {/* Terms Sections */}
      <section className="relative py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {termsSection.map((section, index) => (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: index * 0.1 }}
                className="h-full"
              >
                <Card className={`${section.bgColor} border-2 border-gray-200/50 rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2 h-full`}>
                  {/* Gradient Header */}
                  <div className={`h-2 bg-gradient-to-r ${section.color}`}></div>
                  
                  <CardHeader className="pb-4">
                    <CardTitle className="flex items-center gap-4 text-gray-800">
                      <div className={`w-14 h-14 bg-gradient-to-r ${section.color} rounded-2xl flex items-center justify-center shadow-lg`}>
                        <section.icon className="text-white w-7 h-7" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold">{section.title}</h2>
                        <div className="w-12 h-1 bg-gradient-to-r from-gray-400 to-gray-300 rounded-full mt-2"></div>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  
                  <CardContent>
                    <ul className="space-y-4">
                      {section.content.map((point, pointIndex) => (
                        <motion.li
                          key={pointIndex}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5, delay: index * 0.1 + pointIndex * 0.1 }}
                          className="flex items-start gap-3 p-3 bg-white/50 backdrop-blur-sm rounded-2xl border border-gray-200/50 hover:bg-white/70 transition-colors duration-300"
                        >
                          <CheckCircle className={`w-5 h-5 mt-0.5 flex-shrink-0 text-transparent bg-gradient-to-r ${section.color} bg-clip-text`} />
                          <span className="text-gray-700 leading-relaxed text-sm md:text-base">{point}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Support */}
      <section className="relative py-16 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 border-2 border-gray-200/50 shadow-lg">
              <Lock className="w-12 h-12 text-gray-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                Questions About Our Policies?
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Our team is happy to clarify any aspect of our academy guidelines, registration, or safety indemnity.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Badge className="bg-blue-500/10 text-blue-700 border border-blue-500/20 px-4 py-2">
                  Email: dreamskatesacademy@gmail.com
                </Badge>
                <Badge className="bg-green-500/10 text-green-700 border border-green-500/20 px-4 py-2">
                  WhatsApp: +65 8425 8329
                </Badge>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}