"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { CreditCard, Smartphone, Wallet, Shield, Clock, CheckCircle, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { format } from "date-fns"

const paymentMethods = [
  {
    id: "paynow",
    name: "PayNow / SGQR",
    icon: Smartphone,
    description: "Instant transfer via Singapore UEN: 53497280B",
    fees: "No additional fees",
  },
  {
    id: "card",
    name: "Credit/Debit Card",
    icon: CreditCard,
    description: "Pay securely with Visa, Mastercard, or Amex",
    fees: "No additional fees",
  },
  {
    id: "whatsapp",
    name: "WhatsApp Confirmation",
    icon: Wallet,
    description: "Coordinate booking directly via WhatsApp +65 8425 8329",
    fees: "No additional fees",
  },
]

const courseOptions = [
  { id: "beginner", name: "Beginner Skate Foundation (4 Sessions)", price: 180 },
  { id: "intermediate", name: "Intermediate Maneuver & Slalom (8 Sessions)", price: 220 },
  { id: "advanced", name: "Advanced Speed & Agility (12 Sessions)", price: 320 },
  { id: "holiday-camp", name: "3-Day Holiday Skate Camp", price: 280 },
  { id: "private-1on1", name: "Private 1-on-1 Coaching (60 mins)", price: 90 },
  { id: "gear-rental", name: "Full Skate & Safety Gear Pack", price: 30 },
]

export default function QuickPayPage() {
  const [selectedMethod, setSelectedMethod] = useState("paynow")
  const [selectedCourse, setSelectedCourse] = useState("")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    paynowRef: "",
  })
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentSuccess, setPaymentSuccess] = useState(false)

  const selectedCourseData = courseOptions.find((course) => course.id === selectedCourse)

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handlePayment = async () => {
    setIsProcessing(true)
    setTimeout(() => {
      setIsProcessing(false)
      setPaymentSuccess(true)
    }, 3000)
  }

  if (paymentSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="bg-white rounded-2xl p-8 shadow-2xl max-w-md mx-auto">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
              className="w-20 h-20 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle className="w-10 h-10 text-cyan-600" />
            </motion.div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Payment Successful!</h2>
            <p className="text-gray-600 mb-6">Your payment has been processed successfully. You will receive a confirmation email shortly.</p>
            <Button
              onClick={() => (window.location.href = "/")}
              className="bg-gradient-to-r from-cyan-600 to-cyan-700 hover:from-cyan-700 hover:to-cyan-800 text-white"
            >
              Back to Home
            </Button>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Hero Section */}
      <section className="relative py-40 bg-gradient-to-r from-blue-700 via-blue-800 to-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center">
            <h1 className="text-5xl font-bold mb-8 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">Quick Pay & Register</h1>
            <p className="text-xl max-w-2xl mx-auto text-blue-200">Fast, secure enrollment for DreamSkates Academy Singapore</p>
          </motion.div>
        </div>
      </section>

      {/* Payment Form */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Payment Details */}
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <Card className="shadow-xl bg-white/90 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="text-2xl text-gray-900">Payment Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Course Selection */}
                  <div className="space-y-2">
                    <Label htmlFor="course" className="text-slate-900">Select Program / Course</Label>
                    <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose a program" />
                      </SelectTrigger>
                      <SelectContent>
                        {courseOptions.map((course) => (
                          <SelectItem key={course.id} value={course.id}>
                            {course.name} - S$ {course.price}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Personal Information */}
                  <div className="space-y-4 text-slate-900">
                    <h3 className="font-semibold text-lg">Student / Parent Information</h3>
                    <div className="grid grid-cols-1 gap-4">
                      <div>
                        <Label htmlFor="name" className="text-slate-900">Full Name</Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => handleInputChange("name", e.target.value)}
                          placeholder="e.g. Tan Ah Hock"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email" className="text-slate-900">Email Address</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          placeholder="parent@example.com"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone" className="text-slate-900">Singapore Mobile (WhatsApp)</Label>
                        <Input
                          id="phone"
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                          placeholder="+65 9123 4567"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Payment Method */}
                  <div className="space-y-4 text-slate-900">
                    <h3 className="font-semibold text-lg">Payment Method</h3>
                    <div className="grid gap-3">
                      {paymentMethods.map((method) => (
                        <div
                          key={method.id}
                          onClick={() => setSelectedMethod(method.id)}
                          className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-300 ${
                            selectedMethod === method.id ? "border-blue-600 bg-blue-50" : "border-gray-200 hover:border-blue-300"
                          }`}
                        >
                          <div className="flex items-center space-x-3">
                            <method.icon className={`w-6 h-6 ${selectedMethod === method.id ? "text-blue-600" : "text-gray-500"}`} />
                            <div className="flex-1">
                              <h4 className="font-medium">{method.name}</h4>
                              <p className="text-sm text-gray-600">{method.description}</p>
                            </div>
                            <span className="text-sm text-blue-600 font-medium">{method.fees}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* PayNow details */}
                  {selectedMethod === "paynow" && (
                    <div className="space-y-4 text-slate-900 bg-blue-50/50 p-4 rounded-xl border border-blue-100">
                      <h4 className="font-semibold text-blue-900">PayNow Transfer Instructions</h4>
                      <div className="text-sm space-y-1 text-slate-700">
                        <p><span className="font-semibold">UEN:</span> 53497280B (DREAMSKATES)</p>
                        <p><span className="font-semibold">Reference:</span> Student Name + Mobile Number</p>
                      </div>
                      <div>
                        <Label htmlFor="paynowRef">Transaction Ref / Screenshot Note</Label>
                        <Input id="paynowRef" value={formData.paynowRef} onChange={(e) => handleInputChange("paynowRef", e.target.value)} placeholder="e.g. Ref #123456 or Done via PayNow" />
                      </div>
                    </div>
                  )}

                  {/* Card details */}
                  {selectedMethod === "card" && (
                    <div className="space-y-4 text-slate-900">
                      <h4 className="font-medium">Card Details</h4>
                      <div className="space-y-3">
                        <div>
                          <Label htmlFor="cardNumber">Card Number</Label>
                          <Input id="cardNumber" value={formData.cardNumber} onChange={(e) => handleInputChange("cardNumber", e.target.value)} placeholder="1234 5678 9012 3456" />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <Label htmlFor="expiryDate">Expiry Date</Label>
                            <Input id="expiryDate" value={formData.expiryDate} onChange={(e) => handleInputChange("expiryDate", e.target.value)} placeholder="MM/YY" />
                          </div>
                          <div>
                            <Label htmlFor="cvv">CVV</Label>
                            <Input id="cvv" value={formData.cvv} onChange={(e) => handleInputChange("cvv", e.target.value)} placeholder="123" />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* WhatsApp details */}
                  {selectedMethod === "whatsapp" && (
                    <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 text-sm text-emerald-800 space-y-2">
                      <p className="font-semibold">Direct WhatsApp Coordination</p>
                      <p>You can complete enrollment directly via WhatsApp. Our team will verify slot availability at your preferred venue (ECP, Bishan, Clementi) and provide PayNow transfer details.</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Order Summary */}
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
              <Card className="shadow-xl bg-white/90 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="text-2xl text-gray-900">Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {selectedCourseData ? (
                    <>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center text-slate-900">
                          <span className="font-medium">{selectedCourseData.name}</span>
                          <span className="font-semibold">S$ {selectedCourseData.price}</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between items-center text-lg font-bold text-blue-700">
                          <span>Total Amount</span>
                          <span>S$ {selectedCourseData.price}</span>
                        </div>
                      </div>

                      <Button
                        onClick={handlePayment}
                        disabled={isProcessing || !selectedCourse || !formData.name || !formData.email}
                        className="w-full py-6 text-lg bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50"
                      >
                        {isProcessing ? (
                          <div className="flex items-center space-x-2">
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            <span>Processing Enrollment...</span>
                          </div>
                        ) : (
                          `Confirm & Pay S$ ${selectedCourseData.price}`
                        )}
                      </Button>
                    </>
                  ) : (
                    <div className="text-center text-gray-600 py-8">
                      <AlertCircle className="w-12 h-12 mx-auto mb-4" />
                      <p>Please select a course to continue</p>
                    </div>
                  )}

                  {/* Security Features */}
                  <div className="space-y-3 border-t pt-6 text-cyan-900">
                    <h4 className="font-medium flex items-center gap-2">
                      <Shield className="w-5 h-5 text-cyan-700" />
                      Secure Payment
                    </h4>
                    <div className="space-y-2 text-gray-600 text-sm">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-cyan-600" /> 256-bit SSL encryption
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-cyan-600" /> PCI DSS compliant
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-cyan-600" /> Instant confirmation
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
