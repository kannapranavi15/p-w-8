'use client';

import React, { useState } from 'react';
import { Mail, Phone, Linkedin, Instagram, Facebook, Twitter, Youtube, Play, ChevronLeft, ChevronRight, BookOpen, Award, Users, FileText, Settings, Cpu, Wrench, GraduationCap, Calendar, MapPin, Database, Cloud, Network } from 'lucide-react';

interface Testimonial {
  name: string;
  type: string;
  text: string;
  image: string;
}

interface Publication {
  title: string;
  venue: string;
  year: string;
  type: string;
}

const Portfolio: React.FC = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState<number>(0);

  const testimonials: Testimonial[] = [
    {
      name: "Dr. Research Supervisor",
      type: "ANNA UNIVERSITY, CHENNAI",
      text: "Ms. Lavanya's research work in wireless sensor networks and big data analytics demonstrates exceptional analytical skills and innovative thinking in precision agriculture applications.",
      image: "/img1.jpg"
    },
    {
      name: "Industry Mentor", 
      type: "BIG DATA ANALYTICS EXPERT",
      text: "Working with Lavanya on machine learning projects has been remarkable. Her expertise in healthcare applications using ML algorithms shows great promise for future innovations.",
      image: "/img1.jpg"
    }
  ];

  const publications: Publication[] = [
    {
      title: "LCP-ML: LUNG CANCER PREDICTION USING MACHINE LEARNING ALGORITHMS",
      venue: "Advanced Engineering Science (ISSN: 2096-3246)",
      year: "2022",
      type: "Journal"
    },
    {
      title: "MACHINE LEARNING TECHNIQUES USING BIG DATA ANALYTICS FOR ELECTRONIC HEALTH RECORD SYSTEM- A SURVEY",
      venue: "Design Engineering (ISSN: 0011-9342)",
      year: "2021",
      type: "Journal"
    },
    {
      title: "An Investigation of Data Management in Real Time Traffic: Agility and Functionality Analysis",
      venue: "International Journal of Advanced Research in Basic Engineering Sciences and Technology",
      year: "2018",
      type: "Journal"
    },
    {
      title: "Precision Agriculture using Wireless Sensor Network in Cloud Data Storage",
      venue: "International Conference at Selvam College of Technology",
      year: "2017",
      type: "Conference"
    }
  ];

  const nextTestimonial = (): void => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = (): void => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const scrollToSection = (sectionId: string): void => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo Section */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-700 flex items-center justify-center rounded-lg shadow-lg">
                <div className="w-6 h-6 border-2 border-white rounded-sm"></div>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 tracking-tight">Ms. Lavanya B</h1>
                <p className="text-sm text-gray-600 font-medium">Ph.D. Scholar • Big Data Analytics & ML Expert</p>
              </div>
            </div>
            
            {/* Navigation */}
            <nav className="hidden md:flex gap-8">
              {['About Me', 'Education', 'Experience', 'Research', 'Publications', 'Contact'].map((item, index) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(['about', 'education', 'experience', 'research', 'publications', 'contact'][index])}
                  className="text-gray-700 hover:text-gray-900 transition-colors duration-200 font-medium relative group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-pink-400 transition-all duration-300 group-hover:w-full"></span>
                </button>
              ))}
            </nav>

            {/* Social Links */}
            <div className="flex gap-3">
              {[Mail, Phone].map((Icon, index) => (
                <Icon key={index} className="w-5 h-5 text-gray-600 hover:text-gray-900 cursor-pointer transition-colors duration-200" />
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="bg-gradient-to-br from-pink-50 to-purple-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between flex-col lg:flex-row gap-12">
            <div className="flex-1 text-center lg:text-left lg:pr-12">
              <h2 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                Hello, I'm{'  '}
                <span className="bg-gradient-to-r from-pink-400 to-purple-600 bg-clip-text text-transparent">
                Ms.B.Lavanya
                </span>
              </h2>
              <p className="text-xl text-gray-700 font-medium mb-4">
                Ph.D. Scholar & Big Data Analytics Expert –
              </p>
              <p className="text-lg text-gray-600">
                Specializing in Machine Learning, Wireless Sensor Networks, and Healthcare Analytics with innovative research in precision agriculture and electronic health record systems.
              </p>
            </div>
            <div className="flex-1 flex justify-center lg:justify-end">
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-pink-400 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
                <img 
                  src="/img1.jpg" 
                  alt="Ms. Lavanya B"
                  className="relative w-94 h-120 object-cover rounded-2xl shadow-2xl transform group-hover:scale-105 transition duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative group">
              <div className="absolute -top-4 -left-4 w-full h-full bg-gradient-to-br from-pink-200 to-purple-300 rounded-2xl transform group-hover:scale-105 transition duration-500"></div>
              <img 
                src="/img4.png" 
                alt="Data Analytics Lab"
                className="relative w-full h-96 object-cover rounded-2xl shadow-2xl z-10"
              />
            </div>
            
            <div className="space-y-8">
              <div>
                <h3 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
                  About{' '}
                  <span className="bg-gradient-to-r from-pink-400 to-purple-600 bg-clip-text text-transparent">
                    My Journey
                  </span>
                </h3>
                <p className="text-xl text-gray-700 font-medium mb-6">
                  Researcher & Data Science Innovator –
                </p>
                <p className="text-gray-600 leading-relaxed mb-8">
                  I'm a Ph.D. scholar at Anna University with extensive experience in big data analytics and machine learning. My research focuses on precision agriculture using wireless sensor networks and healthcare applications of ML algorithms. With an M.E. in CSE with Networks specialization and expertise in Python programming, I'm passionate about solving real-world problems through innovative technology solutions.
                </p>
              </div>
              
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Core Competencies:</h4>
                <div className="grid grid-cols-2 gap-4">
                  {['Big Data Analytics', 'Machine Learning', 'Wireless Sensor Networks', 'Python Programming', 'Healthcare Analytics', 'Precision Agriculture'].map((skill, index) => (
                    <div key={index} className="flex items-center gap-3 group">
                      <div className="w-3 h-3 bg-gradient-to-r from-pink-400 to-purple-600 rounded-full group-hover:scale-125 transition duration-300"></div>
                      <span className="text-gray-700 group-hover:text-gray-900 transition duration-300">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-gray-600 leading-relaxed">
                My career objective is to work with organizations that allow me to learn, improve and exploit my skills in the best possible way to achieve organizational goals. I've completed training programs at BSNL and SAIL, gaining practical industry experience in telecommunications and steel manufacturing sectors.
              </p>

              <div className="flex gap-4">
                <a href="/pd.pdf">
                <button className="bg-gradient-to-r from-pink-400 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white px-8 py-3 rounded-lg font-semibold transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                  View Resume
                </button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Timeline */}
      <section id="education" className="py-20 bg-gradient-to-br from-pink-50 to-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-5xl font-bold text-gray-900 mb-4">Educational Journey</h3>
            <p className="text-xl text-gray-600">Academic Qualifications & Professional Development</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                year: "Pursuing",
                title: "Ph.D.",
                description: "Anna University, Chennai. Doctoral research focusing on advanced data analytics and machine learning applications in precision agriculture and healthcare systems.",
                label: "01 \\ DOCTORAL DEGREE"
              },
              {
                year: "2017",
                title: "M.E. CSE (Networks)", 
                description: "K.L.N College of Engineering, Madurai. CGPA: 8.44. Specialized in computer networks with focus on wireless sensor networks and cloud computing.",
                label: "02 \\ MASTER'S DEGREE"
              },
              {
                year: "2013",
                title: "B.Tech. IT", 
                description: "Mahendra Engineering College, Namakkal. 80.21%. Strong foundation in information technology with specialization in network systems and data management.",
                label: "03 \\ BACHELOR'S DEGREE"
              },
              {
                year: "2008",
                title: "Diploma IT",
                description: "C.S.I Polytechnic College, Salem. 79%. Comprehensive diploma in information technology providing practical skills in programming and system administration.",
                label: "04 \\ DIPLOMA"
              }
            ].map((item, index) => (
              <div key={index} className="text-center group">
                <div className="text-6xl font-bold bg-gradient-to-br from-pink-200 to-purple-300 bg-clip-text text-transparent mb-6 group-hover:from-pink-300 group-hover:to-purple-400 transition duration-500">
                  {item.year}
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-4 group-hover:text-pink-600 transition duration-300">
                  {item.title}
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {item.description}
                </p>
                <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-gradient-to-br from-emerald-50 to-green-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-5xl font-bold text-gray-900 mb-4">Professional Experience</h3>
            <p className="text-xl text-gray-600">Research & Industry Training Experience</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Research Experience */}
            <div className="group bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition duration-500 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-pink-500 to-purple-600"></div>
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition duration-500">
                  <GraduationCap className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="bg-pink-100 text-pink-800 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide">
                      Current Research
                    </span>
                    <span className="text-gray-500 text-sm">2017 - Present</span>
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-pink-600 transition duration-300">
                    Ph.D. Research Scholar
                  </h4>
                  <p className="text-gray-600 text-lg font-medium mb-2">Anna University, Chennai</p>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    Conducting advanced research in big data analytics and machine learning with focus on precision agriculture and healthcare applications. Published multiple research papers in international journals.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['Research Publications', 'Conference Presentations', 'Data Analytics', 'ML Applications'].map((subject, index) => (
                      <span key={index} className="bg-pink-50 text-pink-700 px-3 py-1 rounded-lg text-sm font-medium">
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Industry Training */}
            <div className="group bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition duration-500 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-green-600"></div>
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition duration-500">
                  <Settings className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide">
                      Industry Training
                    </span>
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition duration-300">
                    Industrial Exposure
                  </h4>
                  <p className="text-gray-600 text-sm font-medium mb-2">BSNL & SAIL Training Programs</p>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    Completed in-plant training at BSNL Thiruchengode for telecommunications systems and SAIL Salem for industrial automation and data management systems.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['Telecommunications', 'Industrial Systems', 'Data Management'].map((subject, index) => (
                      <span key={index} className="bg-emerald-50 text-emerald-700 px-2 py-1 rounded-lg text-xs font-medium">
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Project Experience */}
          <div className="mt-12 bg-white rounded-3xl shadow-2xl p-12">
            <h4 className="text-3xl font-bold text-gray-900 mb-8 text-center">Major Projects</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="border border-gray-200 rounded-xl p-6 hover:border-pink-300 transition duration-300">
                <div className="bg-pink-100 text-pink-800 px-3 py-1 rounded-full text-xs font-semibold mb-3 inline-block">
                  M.E. PROJECT
                </div>
                <h5 className="text-lg font-bold text-gray-900 mb-2">Precision Agriculture Using WSN</h5>
                <p className="text-sm text-gray-600 mb-2">Domain: Wireless Sensor Network and Big Data Analytics</p>
                <p className="text-sm text-gray-500">Cloud data storage implementation for agricultural optimization</p>
              </div>

              <div className="border border-gray-200 rounded-xl p-6 hover:border-purple-300 transition duration-300">
                <div className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-xs font-semibold mb-3 inline-block">
                  B.TECH PROJECT
                </div>
                <h5 className="text-lg font-bold text-gray-900 mb-2">Adaptive Opportunistic Routing</h5>
                <p className="text-sm text-gray-600 mb-2">Domain: Networks</p>
                <p className="text-sm text-gray-500">Wireless Ad-hoc Network optimization scheme</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research Section */}
      <section id="research" className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-5xl font-bold text-gray-900 mb-4">Research Focus</h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Innovative research in big data analytics, machine learning applications, and wireless sensor networks with practical healthcare and agricultural implementations.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: Database,
                title: "Big Data Analytics",
                description: "Advanced analytics for healthcare systems, traffic management, and real-time data processing with focus on electronic health records.",
                color: "from-blue-400 to-blue-600"
              },
              {
                icon: Cpu,
                title: "Machine Learning",
                description: "ML algorithms for healthcare applications including lung cancer prediction and medical diagnosis systems using advanced computational techniques.",
                color: "from-pink-400 to-pink-600"
              },
              {
                icon: Network,
                title: "Wireless Sensor Networks",
                description: "Precision agriculture applications, cloud data storage integration, and sensor network optimization for smart farming solutions.",
                color: "from-emerald-400 to-emerald-600"
              }
            ].map((area, index) => (
              <div key={index} className="group bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition duration-500 hover:-translate-y-2 text-center">
                <div className={`w-16 h-16 bg-gradient-to-br ${area.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition duration-500 shadow-lg`}>
                  <area.icon className="w-8 h-8 text-white" />
                </div>
                <h5 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-pink-600 transition duration-300">
                  {area.title}
                </h5>
                <p className="text-gray-600 leading-relaxed">
                  {area.description}
                </p>
              </div>
            ))}
          </div>

          {/* Research Achievements */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-white rounded-2xl p-8 shadow-xl">
              <h4 className="text-2xl font-bold text-gray-900 mb-6">Professional Development</h4>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-3 h-3 bg-pink-500 rounded-full mt-2"></div>
                  <div>
                    <span className="text-gray-700 font-medium">FDP on AI and Machine Learning for Healthcare Engineering</span>
                    <p className="text-gray-600 text-sm">New Horizon College of Engineering, Bengaluru (March 2023)</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-3 h-3 bg-purple-500 rounded-full mt-2"></div>
                  <div>
                    <span className="text-gray-700 font-medium">Big Data Analytics Training Programme</span>
                    <p className="text-gray-600 text-sm">Anna University, BIT Campus, Trichy (July 2016)</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full mt-2"></div>
                  <div>
                    <span className="text-gray-700 font-medium">Internet of Things Training</span>
                    <p className="text-gray-600 text-sm">Velammal College of Engineering (February 2016)</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-xl">
              <h4 className="text-2xl font-bold text-gray-900 mb-6">Technical Skills</h4>
              <div className="space-y-4">
                <div className="border-l-4 border-pink-500 pl-4">
                  <h5 className="font-semibold text-gray-900">Programming Languages</h5>
                  <p className="text-gray-600 text-sm">Python, MATLAB</p>
                </div>
                <div className="border-l-4 border-purple-500 pl-4">
                  <h5 className="font-semibold text-gray-900">Operating Systems</h5>
                  <p className="text-gray-600 text-sm">Windows, Linux</p>
                </div>
                <div className="border-l-4 border-emerald-500 pl-4">
                  <h5 className="font-semibold text-gray-900">Specializations</h5>
                  <p className="text-gray-600 text-sm">Big Data Analytics, Machine Learning, WSN</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Publications Section */}
      <section id="publications" className="py-20 bg-gradient-to-br from-pink-50 to-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-5xl font-bold text-gray-900 mb-4">Research Publications</h3>
            <p className="text-xl text-gray-600">Peer-reviewed journals and international conference presentations</p>
          </div>
          
          <div className="grid grid-cols-1 gap-6">
            {publications.map((pub, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition duration-300 group">
                <div className="flex items-start gap-6">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    pub.type === 'Journal' ? 'bg-pink-100' : 'bg-emerald-100'
                  } group-hover:scale-110 transition duration-300`}>
                    <FileText className={`w-6 h-6 ${
                      pub.type === 'Journal' ? 'text-pink-600' : 'text-emerald-600'
                    }`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide ${
                        pub.type === 'Journal' ? 'bg-pink-100 text-pink-800' : 'bg-emerald-100 text-emerald-800'
                      }`}>
                        {pub.type}
                      </span>
                      <span className="text-gray-500 text-sm">{pub.year}</span>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-pink-600 transition duration-300">
                      {pub.title}
                    </h4>
                    <p className="text-gray-600 font-medium">
                      {pub.venue}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <div className="bg-white rounded-2xl p-8 shadow-xl">
              <h4 className="text-2xl font-bold text-gray-900 mb-4">Research Impact</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-pink-600 mb-2">4+</div>
                  <p className="text-gray-600 font-medium">Research Papers</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-purple-600 mb-2">8+</div>
                  <p className="text-gray-600 font-medium">Workshops Attended</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-emerald-600 mb-2">2</div>
                  <p className="text-gray-600 font-medium">Major Projects</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievement" className="py-20 bg-gradient-to-br from-pink-50 to-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-5xl font-bold text-gray-900 mb-4">Recognition & Achievements</h3>
            <p className="text-xl text-gray-600">Professional accomplishments and academic excellence</p>
          </div>
          
          <div className="relative">
            <div className="flex justify-between items-center mb-8">
              <button 
                onClick={prevTestimonial}
                className="w-14 h-14 bg-white rounded-full shadow-xl hover:shadow-2xl flex items-center justify-center transition duration-300 hover:scale-110 hover:bg-pink-50 group"
              >
                <ChevronRight className="w-6 h-6 text-gray-700 group-hover:text-pink-600" />
              </button>
            </div>
            
            <div className="bg-white rounded-3xl shadow-2xl p-8 lg:p-12 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-pink-400 to-purple-600"></div>
              <div className="flex items-start gap-8 flex-col sm:flex-row">
                <div className="relative group mx-auto sm:mx-0">
                  <div className="absolute -inset-2 bg-gradient-to-r from-pink-400 to-purple-600 rounded-full blur opacity-25 group-hover:opacity-40 transition duration-500"></div>
                  <img 
                    src={testimonials[currentTestimonial].image} 
                    alt={testimonials[currentTestimonial].name}
                    className="relative w-20 h-20 rounded-full object-cover shadow-lg"
                  />
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <h4 className="text-2xl font-bold text-gray-900 mb-2">
                    {testimonials[currentTestimonial].name}
                  </h4>
                  <p className="text-sm text-gray-500 uppercase tracking-wide mb-6 font-semibold">
                    {testimonials[currentTestimonial].type}
                  </p>
                  <div className="relative">
                    <div className="text-8xl text-pink-200 font-serif absolute -top-4 -left-4">"</div>
                    <p className="text-gray-600 italic leading-relaxed text-lg relative z-10 pl-8">
                      {testimonials[currentTestimonial].text}
                    </p>
                    <div className="text-8xl text-pink-200 font-serif absolute -bottom-8 right-0">"</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Achievements Grid */}
            <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: Award,
                  title: "Ph.D. Scholar",
                  description: "Advanced research at Anna University",
                  color: "from-yellow-400 to-yellow-600"
                },
                {
                  icon: FileText,
                  title: "Research Publications",
                  description: "4+ papers in international journals",
                  color: "from-pink-400 to-pink-600"
                },
                {
                  icon: Users,
                  title: "Industry Training",
                  description: "BSNL & SAIL exposure programs",
                  color: "from-emerald-400 to-emerald-600"
                },
                {
                  icon: Settings,
                  title: "Technical Expertise",
                  description: "Python, Big Data, ML algorithms",
                  color: "from-purple-400 to-purple-600"
                }
              ].map((achievement, index) => (
                <div key={index} className="group bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition duration-500 hover:-translate-y-2 text-center">
                  <div className={`w-16 h-16 bg-gradient-to-br ${achievement.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition duration-500 shadow-lg`}>
                    <achievement.icon className="w-8 h-8 text-white" />
                  </div>
                  <h5 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-pink-600 transition duration-300">
                    {achievement.title}
                  </h5>
                  <p className="text-gray-600 font-medium">
                    {achievement.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-pink-100 to-purple-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-5xl font-bold text-gray-900 mb-4">Contact Information</h3>
            <p className="text-xl text-gray-700">Get in touch for research collaborations and professional opportunities</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Mail,
                label: "EMAIL –",
                value: "lavanyabalakrishnan89@gmail.com",
                href: "mailto:lavanyabalakrishnan89@gmail.com"
              },
              {
                icon: Phone,
                label: "MOBILE –",
                value: "+91 9943812030",
                href: "tel:+919943812030"
              },
              {
                icon: MapPin,
                label: "LOCATION –",
                value: "Madurai, Tamil Nadu",
                href: "#"
              }
            ].map((contact, index) => (
              <a
                key={index}
                href={contact.href}
                className="group bg-white rounded-3xl p-8 text-center shadow-xl hover:shadow-2xl transition duration-500 hover:-translate-y-2 block"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-pink-400 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition duration-500 shadow-lg">
                  <contact.icon className="w-10 h-10 text-white" />
                </div>
                <p className="text-sm text-gray-500 uppercase tracking-wide font-semibold mb-2">
                  {contact.label}
                </p>
                <p className="text-lg font-semibold text-gray-900 group-hover:text-pink-600 transition duration-300">
                  {contact.value}
                </p>
              </a>
            ))}
          </div>

          {/* Address Information */}
          <div className="mt-16 bg-white rounded-3xl p-12 shadow-2xl text-center">
            <h4 className="text-2xl font-bold text-gray-900 mb-6">Personal Details</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2 text-gray-600">
                <h5 className="font-semibold text-gray-900 mb-3">Current Address</h5>
                <p>A2 11th Avenue, Gladway city</p>
                <p>Avaniyapuram, Madurai – 625012</p>
                <p>Tamil Nadu, India</p>
              </div>
              <div className="space-y-2 text-gray-600">
                <h5 className="font-semibold text-gray-900 mb-3">Family Details</h5>
                <p><span className="font-medium">Father:</span> B. R. Balakrishnan</p>
                <p><span className="font-medium">Mother:</span> B. Dhanalakshmi</p>
                <p><span className="font-medium">DOB:</span> 30-03-1989</p>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-500">
                <span className="font-semibold">Languages:</span> English, Telugu, Tamil
              </p>
              <p className="text-sm text-gray-500 mt-2">
                <span className="font-semibold">Soft Skills:</span> Self-motivated, Dedicated, Adaptive to environment
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8 flex-col sm:flex-row gap-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-700 flex items-center justify-center rounded-lg shadow-lg">
                <div className="w-6 h-6 border-2 border-white rounded-sm"></div>
              </div>
              <div>
                <h4 className="text-lg font-bold text-gray-900">Ms. Lavanya B</h4>
                <p className="text-sm text-gray-600">Ph.D. Scholar • Big Data Analytics & ML Expert</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              {[Mail, Phone].map((Icon, index) => (
                <div
                  key={index}
                  className="w-12 h-12 bg-gray-100 hover:bg-pink-100 rounded-full flex items-center justify-center transition duration-300 cursor-pointer group"
                >
                  <Icon className="w-5 h-5 text-gray-600 group-hover:text-pink-600 transition duration-300" />
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex justify-between items-center text-sm text-gray-500 pt-8 border-t border-gray-200">
            <span>© 2024 Ms. Lavanya B. All rights reserved.</span>
            <span>Research • Innovation • Excellence</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;