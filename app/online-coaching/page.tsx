"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { X, ChevronLeft, ChevronRight, Camera, Trophy, Users, BookOpen, Grid3X3, List, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, Clock, MapPin, ArrowRight, CheckCircle, Globe, Headphones, Monitor } from "lucide-react"
import { format } from "date-fns"

export default function OnlineCoachingPage() {
  const [selectedDate, setSelectedDate] = useState<Date>()
  const [selectedCoach, setSelectedCoach] = useState("")
  const [selectedPackage, setSelectedPackage] = useState("")

  const packages = [
    { name: "Video Stride Analysis", price: "S$ 45", duration: "Virtual / Async", description: "Send us a video of your skating stride. Our ICP head coach breaks down your posture, push-off, and edge control with annotated video review.", features: ["Frame-by-frame video review", "Technique correction notes", "Targeted drill recommendations", "WhatsApp feedback within 48h"], color: "from-blue-700 to-indigo-700", popular: false },
    { name: "Single 1-on-1 Session", price: "S$ 90", duration: "60 minutes", description: "Dedicated private coaching at your preferred Singapore park (ECP, Bishan, Clementi) focusing on your specific learning goals.", features: ["Exclusive 1-on-1 coach attention", "Safe fall & balance foundation", "Direct biomechanical guidance", "Gear setup inspection"], color: "from-blue-600 to-cyan-600", popular: true },
    { name: "4-Session Private Pass", price: "S$ 320", duration: "4 x 60 min", description: "Accelerate your mastery with weekly individualized coaching, rapid milestone assessments, and tailored drills.", features: ["Weekly progress milestones", "Braking & crossover mastery", "Park connector road confidence", "Flexible rescheduling"], color: "from-indigo-700 to-blue-700", popular: false },
    { name: "Competition Rollercross Pass", price: "S$ 600", duration: "8 x 60 min", description: "Intensive 1-on-1 training for competitive racers preparing for the Singapore Rollersports Championships.", features: ["Sprint start & turn acceleration", "Slalom obstacle agility", "Pacing & race strategy", "Video telemetry & timing"], color: "from-slate-900 to-blue-900", popular: false },
  ]

  const coaches = [
    { name: "Coach Nithin", rating: "ICP Level 2", price: "S$ 90/hr", speciality: "Stride Biomechanics & Speed" },
    { name: "Coach Darren Tan", rating: "ICP Level 1", price: "S$ 85/hr", speciality: "Agility & Safe Falling" },
    { name: "Coach Marcus Tan", rating: "ICP Certified", price: "S$ 80/hr", speciality: "Urban Cruising & Braking" },
    { name: "Coach Rachel Lim", rating: "Fitness & Skate", price: "S$ 80/hr", speciality: "Cone Slalom & Core Balance" },
  ]

  const timeSlots = ["09:00 AM","10:00 AM","11:00 AM","02:00 PM","03:00 PM","04:00 PM","05:00 PM","06:00 PM","07:00 PM"]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-emerald-50">
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 bg-gradient-to-r from-blue-800 via-cyan-800 to-emerald-700 text-white">
        <div className="max-w-6xl mx-auto text-center">
          <Badge className="mb-6 bg-gradient-to-r from-blue-700 to-cyan-700 text-white">
            Online Coaching
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-blue-700 to-cyan-700 to-emerald-700 bg-clip-text text-transparent">
            Learn Skating Online
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-cyan-100">
            Get personalized coaching from expert instructors with interactive, flexible sessions.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-700 to-emerald-700 bg-clip-text text-transparent">
            Why Choose Online Coaching?
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[{icon:Globe,title:"Learn Anywhere",description:"Access world-class coaching from anywhere with internet."},
              {icon:Clock,title:"Flexible Timing",description:"Choose time slots that suit your schedule."},
              {icon:Monitor,title:"Interactive Tools",description:"Includes screen sharing and real-time analysis."},
              {icon:Headphones,title:"Personalized Attention",description:"One-on-one sessions tailored to your goals."}]
              .map((f,i) => (
                <Card key={i} className="text-center border-2 border-cyan-700 hover:border-cyan-500 transition-transform hover:scale-105 p-6">
                  <div className="w-16 h-16 mb-4 mx-auto rounded-full bg-gradient-to-tr from-blue-700 to-emerald-700 flex items-center justify-center">
                    <f.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-xl mb-2 text-blue-900">{f.title}</h3>
                  <p className="text-gray-700">{f.description}</p>
                </Card>
              ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-700 to-emerald-700 bg-clip-text text-transparent">
            Choose Your Package
          </h2>
          <div className="grid lg:grid-cols-2 xl:grid-cols-4 gap-6">
            {packages.map((pkg,i) => (
              <Card key={i} className={`relative shadow-lg ${pkg.popular ? "ring-4 ring-emerald-400" : ""}`}>
                {pkg.popular && <div className="absolute top-0 right-0 bg-gradient-to-r from-blue-700 to-cyan-700 text-white px-4 py-1 rounded-bl-lg font-bold text-sm">Most Popular</div>}
                <div className={`h-2 bg-gradient-to-r ${pkg.color}`}></div>
                <CardContent>
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold mb-2 text-blue-900">{pkg.name}</h3>
                    <div className="text-4xl font-extrabold text-emerald-700 mb-1">{pkg.price}</div>
                    <div className="text-gray-600">{pkg.duration}</div>
                  </div>
                  <p className="text-center mb-6 text-gray-700">{pkg.description}</p>
                  <div className="space-y-3 mb-6">
                    {pkg.features.map((f,i) => (
                      <div key={i} className="flex items-center gap-3 text-blue-900">
                        <CheckCircle className="w-5 h-5 text-emerald-700" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                  <Button className={`w-full bg-gradient-to-r ${pkg.color} text-white`} onClick={() => setSelectedPackage(pkg.name)}>Select Package</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Booking */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-700 to-emerald-700 bg-clip-text text-transparent">
            Join Now
          </h2>
          <Card className="shadow-xl">
            <CardContent>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <Label htmlFor="name" className="block font-semibold text-blue-900 mb-1">Full Name</Label>
                    <Input id="name" placeholder="Enter full name" />
                  </div>
                  <div>
                    <Label htmlFor="email" className="block font-semibold text-blue-900 mb-1">Email Address</Label>
                    <Input id="email" type="email" placeholder="Enter email" />
                  </div>
                  <div>
                    <Label htmlFor="phone" className="block font-semibold text-blue-900 mb-1">Phone Number</Label>
                    <Input id="phone" placeholder="Enter phone" />
                  </div>
                  <div>
                    <Label className="block font-semibold text-blue-900 mb-1">Select Coach</Label>
                    <Select value={selectedCoach} onValueChange={setSelectedCoach}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Choose coach" />
                      </SelectTrigger>
                      <SelectContent>
                        {coaches.map((c,i) => (
                          <SelectItem key={i} value={c.name}>{c.name} ({c.rating}) - {c.price}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="block font-semibold text-blue-900 mb-1">Package</Label>
                    <Select value={selectedPackage} onValueChange={setSelectedPackage}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Choose package" />
                      </SelectTrigger>
                      <SelectContent>
                        {packages.map((p,i) => (
                          <SelectItem key={i} value={p.name}>{p.name} - {p.price}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-6">
                  <div>
                    <Label className="block font-semibold text-blue-900 mb-1">Select Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button className="w-full justify-start" variant="outline">
                          <CalendarIcon className="mr-2" />
                          {selectedDate ? format(selectedDate, 'PPP') : "Pick a date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent>
                        <Calendar mode="single" selected={selectedDate} onSelect={setSelectedDate} />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div>
                    <Label className="block font-semibold text-blue-900 mb-1">Time Slot</Label>
                    <div className="grid grid-cols-3 gap-2">
                      {timeSlots.map((time,i) => (
                        <Button key={i} size="sm" variant="outline" className="hover:bg-cyan-50 hover:border-cyan-500">{time}</Button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="level" className="block font-semibold text-blue-900 mb-1">Skating Level</Label>
                    <Select>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Choose your level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="beginner">Stage 01: Beginner (First-timer, balance & safe fall)</SelectItem>
                        <SelectItem value="novice">Stage 02: Novice (Forward stride & heel braking)</SelectItem>
                        <SelectItem value="intermediate">Stage 03: Intermediate (Parallel turns & crossovers)</SelectItem>
                        <SelectItem value="competitive">Stage 04: Competitive / Rollercross (Speed & slalom)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="goals" className="block font-semibold text-blue-900 mb-1">Learning Goals</Label>
                    <Textarea placeholder="e.g. Master stopping before skating at East Coast Park, or prep for SRSC rollercross" />
                  </div>
                </div>
              </div>
              <div className="mt-8 text-center">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-12 font-bold shadow-lg">
                  Confirm Booking <ArrowRight className="ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 bg-gradient-to-br from-blue-900 via-indigo-950 to-slate-950">
        <div className="max-w-6xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-12">Student Success Stories</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[{name:"Ryan Tan (Age 8)",improvement:"Wobbly First Steps → ECP Cruiser",testimonial:"Coach Nithin's patience was amazing. In just 4 sessions, Ryan was confidently rolling without fear!"},
              {name:"Chloe Lim (Adult Skater)",improvement:"Nervous Beginner → Urban Commuter",testimonial:"The 1-on-1 sessions were game-changing. Having video analysis and dedicated stride coaching gave me complete road confidence."},
              {name:"Jayden Teo (Age 11)",improvement:"Intermediate → SRSC Rollercross Top 5",testimonial:"The obstacle course and sprint timing drills prepared Jayden for national level competition. Best skate coaching in SG!"}]
              .map((s,i) => (
                <Card key={i} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-white text-left">
                  <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center mb-4">
                    <Star className="w-6 h-6 text-yellow-300 fill-yellow-300" />
                  </div>
                  <h3 className="text-xl font-bold">{s.name}</h3>
                  <div className="text-blue-300 font-semibold text-sm mb-3">{s.improvement}</div>
                  <p className="italic text-slate-200 text-sm">"{s.testimonial}"</p>
                </Card>
              ))}
          </div>
        </div>
      </section>
    </div>
  )
}
