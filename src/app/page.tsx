"use client"

import { useState, useEffect } from "react";
import { Phone, TrendingUp, ArrowRight, Menu, X, ChevronDown, Mail, MapPin, Clock, Twitter, Instagram, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme-toggle";
import { motion } from "framer-motion";
import Image from "next/image";

const animatedTexts = [
  "AI Solutions for Development & Marketing",
  "Custom Web & Mobile Applications",
  "AI-Powered Business Solutions"
];

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showAllIndustries, setShowAllIndustries] = useState(false);
  const [displayText, setDisplayText] = useState("");
  const [textIndex, setTextIndex] = useState(0);

  useEffect(() => {
    const currentText = animatedTexts[textIndex];
    let charIndex = 0;
    
    const typingInterval = setInterval(() => {
      if (charIndex <= currentText.length) {
        setDisplayText(currentText.slice(0, charIndex));
        charIndex++;
      } else {
        clearInterval(typingInterval);
        setTimeout(() => {
          setTextIndex((prev) => (prev + 1) % animatedTexts.length);
        }, 2000);
      }
    }, 100);

    return () => clearInterval(typingInterval);
  }, [textIndex]);

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Left side - Company name moved inward */}
            <div className="hidden md:flex items-center">
              <div className="ml-8">
                <h1 className="text-2xl font-bold text-blue-500">Omniweb</h1>
              </div>
            </div>
            
            {/* Centered Desktop Navigation */}
            <div className="hidden md:block">
              <div className="flex items-baseline space-x-4">
                {/* Services dropdown */}
                <div className="relative group">
                  <a href="#services" className="text-blue-500 hover:text-blue-400 px-3 py-2 rounded-md text-base font-bold transition-colors">
                    Services
                  </a>
                  
                  {/* Dropdown appears on hover */}
                  <div className="absolute top-full mt-2 left-0 bg-card/95 backdrop-blur-xl border border-border/50 rounded-lg shadow-xl z-[100] min-w-[280px] invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-300 transform -translate-y-2 group-hover:translate-y-0">
                    <div className="p-4 space-y-3">
                      <a href="/services/web-mobile-development" className="flex items-start space-x-3 p-3 rounded-md hover:bg-primary/10 transition-all duration-200 group/item">
                        <div className="p-2 rounded-lg bg-gradient-to-br from-purple-500/20 to-purple-600/20 border border-purple-500/30">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-purple-500">
                            <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
                            <path d="M9 9h6v6H9z" fill="currentColor" opacity="0.2"/>
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-bold text-foreground mb-1">Web & Mobile Development</h4>
                          <p className="text-xs text-muted-foreground">Custom websites and mobile applications</p>
                        </div>
                      </a>
                      
                      <a href="/services/ai-chatbots" className="flex items-start space-x-3 p-3 rounded-md hover:bg-primary/10 transition-all duration-200 group/item">
                        <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500/20 to-blue-600/20 border border-blue-500/30">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-blue-500">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="currentColor" opacity="0.2"/>
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-bold text-foreground mb-1">AI Chatbots & Virtual Assistants</h4>
                          <p className="text-xs text-muted-foreground">Intelligent conversational AI solutions</p>
                        </div>
                      </a>
                      
                      <a href="/services/voice-telephony" className="flex items-start space-x-3 p-3 rounded-md hover:bg-primary/10 transition-all duration-200 group/item">
                        <div className="p-2 rounded-lg bg-gradient-to-br from-pink-500/20 to-pink-600/20 border border-pink-500/30">
                          <Phone className="h-4 w-4 text-pink-500" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-bold text-foreground mb-1">Voice & AI Telephony</h4>
                          <p className="text-xs text-muted-foreground">Advanced voice solutions powered by AI</p>
                        </div>
                      </a>
                      
                      <a href="/services/digital-marketing" className="flex items-start space-x-3 p-3 rounded-md hover:bg-primary/10 transition-all duration-200 group/item">
                        <div className="p-2 rounded-lg bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 border border-cyan-500/30">
                          <TrendingUp className="h-4 w-4 text-cyan-500" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-bold text-foreground mb-1">Digital Marketing & SEO</h4>
                          <p className="text-xs text-muted-foreground">Comprehensive marketing strategies</p>
                        </div>
                      </a>
                      
                      <div className="border-t border-border/50 pt-3 mt-3">
                        <a href="#services" className="flex items-center text-blue-500 hover:text-blue-400 text-sm font-medium transition-colors">
                          <span>See all services</span>
                          <ArrowRight className="ml-2 h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Industries dropdown */}
                <div className="relative group">
                  <a href="#industries" className="text-blue-500 hover:text-blue-400 px-3 py-2 rounded-md text-base font-bold transition-colors">
                    Industries
                  </a>
                  
                  {/* Dropdown appears on hover */}
                  <div className="absolute top-full mt-2 left-0 bg-card/95 backdrop-blur-xl border border-border/50 rounded-lg shadow-xl z-[100] min-w-[280px] invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-300 transform -translate-y-2 group-hover:translate-y-0">
                    <div className="p-4 space-y-3">
                      <a href="/industries/healthcare" className="flex items-start space-x-3 p-3 rounded-md hover:bg-primary/10 transition-all duration-200 group/item">
                        <div className="p-2 rounded-lg bg-gradient-to-br from-purple-500/20 to-purple-600/20 border border-purple-500/30">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-purple-500">
                            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" stroke="currentColor" strokeWidth="2" fill="none"/>
                            <polyline points="9,22 9,12 15,12 15,22" stroke="currentColor" strokeWidth="2" fill="none"/>
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-bold text-foreground mb-1">Healthcare & Life Sciences</h4>
                          <p className="text-xs text-muted-foreground">Digital solutions for medical and healthcare organizations</p>
                        </div>
                      </a>
                      
                      <a href="/industries/ecommerce" className="flex items-start space-x-3 p-3 rounded-md hover:bg-primary/10 transition-all duration-200 group/item">
                        <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500/20 to-blue-600/20 border border-blue-500/30">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-blue-500">
                            <rect x="2" y="3" width="20" height="14" rx="2" ry="2" stroke="currentColor" strokeWidth="2" fill="none"/>
                            <line x1="8" y1="21" x2="16" y2="21" stroke="currentColor" strokeWidth="2"/>
                            <line x1="12" y1="17" x2="12" y2="21" stroke="currentColor" strokeWidth="2"/>
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-bold text-foreground mb-1">E-Commerce & Retail</h4>
                          <p className="text-xs text-muted-foreground">Online stores and retail technology solutions</p>
                        </div>
                      </a>
                      
                      <a href="/industries/education" className="flex items-start space-x-3 p-3 rounded-md hover:bg-primary/10 transition-all duration-200 group/item">
                        <div className="p-2 rounded-lg bg-gradient-to-br from-green-500/20 to-green-600/20 border border-green-500/30">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-green-500">
                            <polyline points="22,12 18,12 15,21 9,3 6,12 2,12" stroke="currentColor" strokeWidth="2" fill="none"/>
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-bold text-foreground mb-1">Education</h4>
                          <p className="text-xs text-muted-foreground">EdTech and learning management solutions</p>
                        </div>
                      </a>
                      
                      <div className="flex items-start space-x-3 p-3 rounded-md hover:bg-primary/10 transition-all duration-200 group/item">
                        <div className="p-2 rounded-lg bg-gradient-to-br from-orange-500/20 to-orange-600/20 border border-orange-500/30">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-orange-500">
                            <rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
                            <rect x="9" y="9" width="6" height="6" stroke="currentColor" strokeWidth="2" fill="none"/>
                            <path d="M9 1v6M15 1v6M9 17v6M15 17v6M1 9h6M17 9h6M1 15h6M17 15h6" stroke="currentColor" strokeWidth="2"/>
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-bold text-foreground mb-1">Manufacturing</h4>
                          <p className="text-xs text-muted-foreground">Industrial automation and IoT solutions</p>
                        </div>
                      </div>
                      
                      <div className="border-t border-border/50 pt-3 mt-3">
                        <a href="#industries" className="flex items-center text-blue-500 hover:text-blue-400 text-sm font-medium transition-colors">
                          <span>See all industries</span>
                          <ArrowRight className="ml-2 h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Resources dropdown */}
                <div className="relative group">
                  <a href="#resources" className="text-blue-500 hover:text-blue-400 px-3 py-2 rounded-md text-base font-bold transition-colors">
                    Resources
                  </a>
                  
                  {/* Dropdown appears on hover */}
                  <div className="absolute top-full mt-2 left-0 bg-card/95 backdrop-blur-xl border border-border/50 rounded-lg shadow-xl z-[100] min-w-[280px] invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-300 transform -translate-y-2 group-hover:translate-y-0">
                    <div className="p-4 space-y-3">
                      <a href="/resources/technical-docs" className="flex items-start space-x-3 p-3 rounded-md hover:bg-primary/10 transition-all duration-200 group/item">
                        <div className="p-2 rounded-lg bg-gradient-to-br from-indigo-500/20 to-indigo-600/20 border border-indigo-500/30">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-indigo-500">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="currentColor" strokeWidth="2" fill="none"/>
                            <polyline points="14,2 14,8 20,8" stroke="currentColor" strokeWidth="2" fill="none"/>
                            <line x1="16" y1="13" x2="8" y2="13" stroke="currentColor" strokeWidth="2"/>
                            <line x1="16" y1="17" x2="8" y2="17" stroke="currentColor" strokeWidth="2"/>
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-bold text-foreground mb-1">Technical Documentation</h4>
                          <p className="text-xs text-muted-foreground">Comprehensive guides and API references</p>
                        </div>
                      </a>
                      
                      <a href="/resources/community" className="flex items-start space-x-3 p-3 rounded-md hover:bg-primary/10 transition-all duration-200 group/item">
                        <div className="p-2 rounded-lg bg-gradient-to-br from-purple-500/20 to-purple-600/20 border border-purple-500/30">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-purple-500">
                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="2" fill="none"/>
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-bold text-foreground mb-1">Community Hub</h4>
                          <p className="text-xs text-muted-foreground">Join our developer community</p>
                        </div>
                      </a>
                      
                      <div className="flex items-start space-x-3 p-3 rounded-md hover:bg-primary/10 transition-all duration-200 group/item">
                        <div className="p-2 rounded-lg bg-gradient-to-br from-pink-500/20 to-pink-600/20 border border-pink-500/30">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-pink-500">
                            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="currentColor" strokeWidth="2" fill="none"/>
                            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" stroke="currentColor" strokeWidth="2" fill="none"/>
                            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-bold text-foreground mb-1">Follow on Instagram</h4>
                          <p className="text-xs text-muted-foreground">Latest updates and behind the scenes</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3 p-3 rounded-md hover:bg-primary/10 transition-all duration-200 group/item">
                        <div className="p-2 rounded-lg bg-gradient-to-br from-blue-600/20 to-blue-700/20 border border-blue-600/30">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-blue-600">
                            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" stroke="currentColor" strokeWidth="2" fill="none"/>
                            <rect x="2" y="9" width="4" height="12" stroke="currentColor" strokeWidth="2" fill="none"/>
                            <circle cx="4" cy="4" r="2" stroke="currentColor" strokeWidth="2" fill="none"/>
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-bold text-foreground mb-1">LinkedIn</h4>
                          <p className="text-xs text-muted-foreground">Professional updates and insights</p>
                        </div>
                      </div>
                      
                      <div className="border-t border-border/50 pt-3 mt-3">
                        <a href="#resources" className="flex items-center text-blue-500 hover:text-blue-400 text-sm font-medium transition-colors">
                          <span>See all resources</span>
                          <ArrowRight className="ml-2 h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                
                <a href="#pricing" className="text-blue-500 hover:text-blue-400 px-3 py-2 rounded-md text-base font-bold transition-colors">
                  Pricing
                </a>
                <a href="/blog" className="text-blue-500 hover:text-blue-400 px-3 py-2 rounded-md text-base font-bold transition-colors">
                  Blog
                </a>
              </div>
            </div>

            {/* Right side - Contact CTA and theme toggle */}
            <div className="hidden md:flex items-center space-x-4">
              <Button
                variant="default"
                className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-6 py-2 rounded-xl border-0 shadow-lg hover:shadow-xl transition-all duration-300 font-bold"
              >
                Contact Us
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <div className="mr-8">
                <ThemeToggle />
              </div>
            </div>

            {/* Mobile logo and menu button */}
            <div className="md:hidden flex items-center justify-between w-full">
              <h1 className="text-2xl font-bold text-blue-500">Omniweb</h1>
              <div className="flex items-center space-x-4">
                <ThemeToggle />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                  {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.div 
            className="md:hidden"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-background border-t">
              <a href="#services" className="text-blue-500 hover:text-blue-400 block px-3 py-2 rounded-md text-lg font-bold">
                Services
              </a>
              <a href="#industries" className="text-blue-500 hover:text-blue-400 block px-3 py-2 rounded-md text-lg font-bold">
                Industries
              </a>
              <a href="#resources" className="text-blue-500 hover:text-blue-400 block px-3 py-2 rounded-md text-lg font-bold">
                Resources
              </a>
              <a href="#pricing" className="text-blue-500 hover:text-blue-400 block px-3 py-2 rounded-md text-lg font-bold">
                Pricing
              </a>
              <a href="/blog" className="text-blue-500 hover:text-blue-400 block px-3 py-2 rounded-md text-lg font-bold">
                Blog
              </a>
              <div className="pt-3">
                <Button
                  variant="default"
                  className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-6 py-2 rounded-xl border-0 shadow-lg hover:shadow-xl transition-all duration-300 font-bold"
                >
                  Contact Us
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="py-6 lg:py-8 pb-32 relative overflow-hidden min-h-[calc(100vh-4rem)]">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-l from-blue-400/10 to-cyan-400/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 h-full flex items-center">
          <motion.div 
            className="max-w-5xl mx-auto text-center w-full"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Main Heading */}
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 leading-tight min-h-[120px] md:min-h-[140px] lg:min-h-[160px] xl:min-h-[180px] flex items-center justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent">
                {displayText}
                <span className="animate-pulse">|</span>
              </span>
            </motion.h1>
            
            {/* Subtitle */}
            <motion.p 
              className="text-lg md:text-xl lg:text-2xl text-muted-foreground mb-8 max-w-5xl mx-auto leading-relaxed opacity-90"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Transform Your Business with Cutting AI Solutions and Strategic Digital Marketing
            </motion.p>
            
            {/* Large Input Field */}
            <motion.div 
              className="max-w-4xl mx-auto mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
                <div className="relative bg-card/90 backdrop-blur-xl border border-border/50 rounded-2xl p-6 shadow-2xl hover:shadow-3xl transition-all duration-300">
                  <textarea
                    className="w-full bg-transparent text-foreground placeholder-muted-foreground text-base md:text-lg leading-relaxed resize-none outline-none min-h-[80px] placeholder-animate"
                    placeholder="Type or speak your idea and let us bring it to life together..."
                    rows={3}
                  />
                  <style jsx>{`
                    .placeholder-animate::placeholder {
                      background: linear-gradient(90deg, 
                        #3b82f6, 
                        #8b5cf6, 
                        #ec4899, 
                        #f59e0b, 
                        #10b981, 
                        #3b82f6
                      );
                      background-size: 200% 100%;
                      background-clip: text;
                      -webkit-background-clip: text;
                      -webkit-text-fill-color: transparent;
                      animation: waveMove 3s ease-in-out infinite;
                    }
                    
                    @keyframes waveMove {
                      0%, 100% {
                        background-position: 0% 50%;
                      }
                      50% {
                        background-position: 100% 50%;
                      }
                    }
                  `}</style>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center space-x-4 text-muted-foreground">
                      <button 
                        className="hover:text-primary transition-colors group"
                        onClick={() => document.getElementById('file-upload')?.click()}
                        title="Attach Files"
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:stroke-orange-400">
                          <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>
                        </svg>
                        <span className="sr-only">Attach Files</span>
                      </button>
                      <button 
                        className="hover:text-primary transition-colors group"
                        onClick={() => {
                          const textarea = document.querySelector('textarea');
                          if (textarea && textarea.value) {
                            // AI enhance prompt functionality
                            textarea.value = `Please enhance this prompt: "${textarea.value}"`;
                          }
                        }}
                        title="AI Improve Prompt"
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="group-hover:fill-pink-500">
                          <rect x="3" y="3" width="18" height="18" rx="4" fill="url(#aiGradient)" />
                          <path d="M9 7.5L11 9.5L15 5.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          <circle cx="7" cy="12" r="1" fill="white"/>
                          <circle cx="17" cy="16" r="1" fill="white"/>
                          <path d="M11 13L13 15" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                          <text x="12" y="18" textAnchor="middle" fontSize="6" fill="white" fontWeight="bold">AI</text>
                          <defs>
                            <linearGradient id="aiGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#8B5CF6" />
                              <stop offset="50%" stopColor="#EC4899" />
                              <stop offset="100%" stopColor="#06B6D4" />
                            </linearGradient>
                          </defs>
                        </svg>
                        <span className="sr-only">AI Improve Prompt</span>
                      </button>
                      <input 
                        type="file" 
                        id="file-upload" 
                        multiple 
                        className="hidden" 
                        accept=".pdf,.doc,.docx,.txt,.md,.json,.csv,.xlsx"
                        onChange={(e) => {
                          const files = e.target.files;
                          if (files && files.length > 0) {
                            const fileNames = Array.from(files).map(f => f.name).join(', ');
                            const textarea = document.querySelector('textarea');
                            if (textarea) {
                              textarea.value += `\n\nAttached files: ${fileNames}`;
                            }
                          }
                        }}
                      />
                    </div>
                    <div className="flex items-center space-x-3">
                      <button 
                        className="flex items-center space-x-2 bg-gray-800/80 hover:bg-gray-700/80 text-white px-3 py-2 rounded-full transition-all duration-300 backdrop-blur-sm border border-gray-600/30 text-sm"
                        onClick={() => {
                          // Voice mode functionality
                          console.log('Voice mode activated');
                        }}
                        title="Voice Mode"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="6" y="6" width="3" height="6" rx="1"/>
                          <rect x="9" y="4" width="3" height="10" rx="1"/>
                          <rect x="12" y="7" width="3" height="4" rx="1"/>
                          <rect x="15" y="5" width="3" height="8" rx="1"/>
                        </svg>
                        <span className="text-sm font-medium">Voice</span>
                      </button>
                      <Button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-6 py-2 rounded-xl border-0 shadow-lg hover:shadow-xl transition-all duration-300 text-sm">
                        Generate
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Quick Start Examples */}
            <motion.div 
              className="flex flex-wrap gap-2 justify-center max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
            >
              {/* First 3 examples */}
              <div className="relative">
                <Button 
                  variant="outline" 
                  size="sm"
                  className="border-border/30 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 text-sm font-bold flex items-center space-x-1.5 py-1.5 px-3 hover:scale-105 relative z-10"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-green-500">
                    <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17M17 13v6a2 2 0 01-2 2H9a2 2 0 01-2 2v-6" stroke="currentColor" strokeWidth="2" fill="none"/>
                    <circle cx="9" cy="20" r="1" fill="currentColor"/>
                    <circle cx="20" cy="20" r="1" fill="currentColor"/>
                  </svg>
                  <span>Build an E-Commerce Website</span>
                </Button>
              </div>

              <div className="relative">
                <Button 
                  variant="outline" 
                  size="sm"
                  className="border-border/30 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 text-sm font-bold flex items-center space-x-1.5 py-1.5 px-3 hover:scale-105 relative z-10"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-purple-500">
                    <path d="M3 3l18 9-18 9V3z" fill="currentColor" opacity="0.2"/>
                    <path d="M3 3l18 9-18 9V3z" stroke="currentColor" strokeWidth="2" fill="none"/>
                    <polyline points="9,9 12,12 9,15" stroke="white" strokeWidth="1.5" fill="none"/>
                  </svg>
                  <span>Build a Marketing Funnel</span>
                </Button>
              </div>

              <div className="relative">
                <Button 
                  variant="outline" 
                  size="sm"
                  className="border-border/30 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 text-sm font-bold flex items-center space-x-1.5 py-1.5 px-3 hover:scale-105 relative z-10"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-cyan-500">
                    <rect x="5" y="2" width="14" height="20" rx="2" fill="currentColor" opacity="0.2"/>
                    <rect x="5" y="2" width="14" height="20" rx="2" stroke="currentColor" strokeWidth="2"/>
                    <line x1="12" y1="18" x2="12.01" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  <span>Build a Mobile App</span>
                </Button>
              </div>

              {/* More dropdown */}
              <div className="relative group">
                <Button 
                  variant="outline" 
                  size="sm"
                  className="border-border/30 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 text-sm font-bold flex items-center space-x-1.5 py-1.5 px-3 group-hover:scale-110 group-hover:px-4 group-hover:py-2 relative z-10"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-gray-500 group-hover:text-blue-500 transition-colors">
                    <circle cx="12" cy="12" r="3" fill="currentColor"/>
                    <circle cx="12" cy="5" r="3" fill="currentColor"/>
                    <circle cx="12" cy="19" r="3" fill="currentColor"/>
                  </svg>
                  <span className="group-hover:font-medium transition-all">More</span>
                  <ChevronDown className="h-3 w-3 transition-all duration-300 group-hover:h-4 group-hover:w-4" />
                </Button>
                
                {/* Dropdown appears on hover - positioned below */}
                <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-card/95 backdrop-blur-xl border border-border/50 rounded-lg shadow-xl z-[100] min-w-[200px] invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-2 group-hover:translate-y-0">
                  <div className="p-2 space-y-1">
                    <button className="w-full text-left px-3 py-2 text-xs hover:bg-primary/10 rounded-md transition-all duration-200 flex items-center space-x-2 hover:scale-105">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-orange-500">
                        <rect x="3" y="3" width="18" height="18" rx="2" fill="currentColor" opacity="0.2"/>
                        <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
                        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" fill="none"/>
                        <path d="M12 1v6m0 6v6m11-7h-6m-6 0H1" stroke="currentColor" strokeWidth="2"/>
                      </svg>
                      <span>Build a Landing Page</span>
                    </button>
                    <button className="w-full text-left px-3 py-2 text-xs hover:bg-primary/10 rounded-md transition-all duration-200 flex items-center space-x-2 hover:scale-105">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-pink-500">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="currentColor" opacity="0.2"/>
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="currentColor" strokeWidth="2"/>
                      </svg>
                      <span>Build an Agency Website</span>
                    </button>
                    <button className="w-full text-left px-3 py-2 text-xs hover:bg-primary/10 rounded-md transition-all duration-200 flex items-center space-x-2 hover:scale-105">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-blue-500">
                        <rect x="3" y="4" width="18" height="15" rx="2" fill="currentColor" opacity="0.2"/>
                        <rect x="3" y="4" width="18" height="15" rx="2" stroke="currentColor" strokeWidth="2"/>
                        <line x1="3" y1="9" x2="21" y2="9" stroke="currentColor" strokeWidth="2"/>
                        <circle cx="7" cy="6.5" r="0.5" fill="currentColor"/>
                        <circle cx="9" cy="6.5" r="0.5" fill="currentColor"/>
                        <circle cx="11" cy="6.5" r="0.5" fill="currentColor"/>
                      </svg>
                      <span>Build a Business Website</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-card/20 backdrop-blur-sm relative">
        {/* Subtle animated background */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-blue-500 mb-4">
              Our Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive AI-powered solutions to accelerate your business growth
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left side - Services Grid */}
            <div className="lg:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Service 1 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <Card className="p-6 hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-500 transform hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50">
                    <CardContent className="p-0">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-600/20 border border-purple-500/30">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-purple-500">
                            <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
                            <path d="M9 9h6v6H9z" fill="currentColor" opacity="0.2"/>
                            <path d="M9 9h6v6H9z" stroke="currentColor" strokeWidth="2" fill="none"/>
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-foreground mb-2">Web & Mobile Development</h3>
                          <p className="text-sm text-muted-foreground">Custom websites and mobile applications built with modern technologies</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Service 2 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <Card className="p-6 hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-500 transform hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50">
                    <CardContent className="p-0">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/20 border border-blue-500/30">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-blue-500">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="currentColor" opacity="0.2"/>
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="currentColor" strokeWidth="2"/>
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-foreground mb-2">AI Chatbots & Virtual Assistants</h3>
                          <p className="text-sm text-muted-foreground">Intelligent conversational AI to enhance customer experience</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Service 3 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <Card className="p-6 hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-500 transform hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50">
                    <CardContent className="p-0">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 rounded-xl bg-gradient-to-br from-pink-500/20 to-pink-600/20 border border-pink-500/30">
                          <Phone className="h-6 w-6 text-pink-500" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-foreground mb-2">Voice & AI Telephony</h3>
                          <p className="text-sm text-muted-foreground">Advanced voice solutions powered by artificial intelligence</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Service 4 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <Card className="p-6 hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-500 transform hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50">
                    <CardContent className="p-0">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 rounded-xl bg-gradient-to-br from-green-500/20 to-green-600/20 border border-green-500/30">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-green-500">
                            <rect x="3" y="3" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="2" fill="none"/>
                            <rect x="15" y="3" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="2" fill="none"/>
                            <rect x="3" y="15" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="2" fill="none"/>
                            <rect x="15" y="15" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="2" fill="none"/>
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-foreground mb-2">API Integrations</h3>
                          <p className="text-sm text-muted-foreground">Seamless connections with thousands of third-party services</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Service 5 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <Card className="p-6 hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-500 transform hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50">
                    <CardContent className="p-0">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-600/20 border border-orange-500/30">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-orange-500">
                            <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="2" fill="none"/>
                            <path d="M2 17l10 5 10-5" stroke="currentColor" strokeWidth="2" fill="none"/>
                            <path d="M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" fill="none"/>
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-foreground mb-2">Cloud Infrastructure</h3>
                          <p className="text-sm text-muted-foreground">Scalable cloud solutions and deployment strategies</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Service 6 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <Card className="p-6 hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-500 transform hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50">
                    <CardContent className="p-0">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 border border-cyan-500/30">
                          <TrendingUp className="h-6 w-6 text-cyan-500" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-foreground mb-2">Digital Marketing & SEO</h3>
                          <p className="text-sm text-muted-foreground">Comprehensive marketing strategies for business growth</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </div>

            {/* Right side - Featured Service */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="group"
              >
                <Card className="h-[500px] bg-gradient-to-br from-blue-600/90 to-purple-600/90 border-none text-white overflow-hidden relative transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/30">
                  {/* Animated background gradients */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/30 to-purple-500/30 opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
                  
                  {/* Floating animated orbs */}
                  <div className="absolute top-1/4 left-1/4 w-8 h-8 bg-white/10 rounded-full animate-pulse blur-sm"></div>
                  <div className="absolute bottom-1/3 right-1/4 w-6 h-6 bg-white/15 rounded-full animate-bounce" style={{animationDelay: '0.5s'}}></div>
                  <div className="absolute top-1/2 right-1/3 w-4 h-4 bg-white/20 rounded-full animate-ping" style={{animationDelay: '1s'}}></div>
                  
                  {/* Animated badge */}
                  <motion.div 
                    className="absolute top-4 right-4 text-xs font-medium bg-white/20 backdrop-blur-sm px-2 py-1 rounded-full"
                    animate={{ 
                      scale: [1, 1.1, 1],
                      opacity: [0.8, 1, 0.8]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    AI MODEL
                  </motion.div>
                  
                  <CardContent className="p-6 relative z-10 h-full flex flex-col justify-between">
                    <div>
                      <div className="mb-6">
                        <motion.div 
                          className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4 group-hover:bg-white/30 transition-all duration-500"
                          whileHover={{ 
                            rotate: 360,
                            scale: 1.1
                          }}
                          transition={{ 
                            duration: 0.8,
                            ease: "easeInOut"
                          }}
                        >
                          <motion.svg 
                            width="32" 
                            height="32" 
                            viewBox="0 0 24 24" 
                            fill="none" 
                            className="text-white"
                            animate={{ 
                              rotateY: [0, 360]
                            }}
                            transition={{
                              duration: 3,
                              repeat: Infinity,
                              ease: "linear"
                            }}
                          >
                            <rect x="3" y="3" width="18" height="18" rx="4" fill="url(#aiGradient)" />
                            <path d="M9 7.5L11 9.5L15 5.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                            <circle cx="7" cy="12" r="1" fill="white"/>
                            <circle cx="17" cy="16" r="1" fill="white"/>
                            <path d="M11 13L13 15" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                            <text x="12" y="18" textAnchor="middle" fontSize="6" fill="white" fontWeight="bold">AI</text>
                            <defs>
                              <linearGradient id="aiGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#8B5CF6" />
                                <stop offset="50%" stopColor="#EC4899" />
                                <stop offset="100%" stopColor="#06B6D4" />
                              </linearGradient>
                            </defs>
                          </motion.svg>
                        </motion.div>
                        <motion.div 
                          className="space-y-2 mb-4"
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          transition={{ 
                            duration: 1,
                            delay: 0.5,
                            staggerChildren: 0.2
                          }}
                        >
                          <motion.div 
                            className="text-xs font-medium opacity-80"
                            initial={{ x: -20, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 0.8 }}
                            transition={{ duration: 0.5, delay: 0.6 }}
                          >
                            INSTRUCTIONS
                          </motion.div>
                          <motion.div 
                            className="text-xs font-medium opacity-80"
                            initial={{ x: -20, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 0.8 }}
                            transition={{ duration: 0.5, delay: 0.8 }}
                          >
                            CAPABILITIES & TOOLS
                          </motion.div>
                          <motion.div 
                            className="text-xs font-medium opacity-80"
                            initial={{ x: -20, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 0.8 }}
                            transition={{ duration: 0.5, delay: 1.0 }}
                          >
                            OBJECTIVE
                          </motion.div>
                        </motion.div>
                      </div>
                      <motion.h3 
                        className="text-2xl font-bold mb-4"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                      >
                        AI Solutions
                      </motion.h3>
                      <motion.p 
                        className="text-white/90 leading-relaxed mb-6"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                      >
                        Build intelligent AI agents and solutions using advanced cloud AI services. Create custom websites, marketing funnels, and mobile applications powered by cutting-edge artificial intelligence technology.
                      </motion.p>
                    </div>
                    <div>
                      <motion.div 
                        className="text-xs font-medium mb-4 opacity-80"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 0.8 }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                      >
                        CLOUD AI POWERED
                      </motion.div>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Button 
                          variant="secondary" 
                          className="bg-white/20 hover:bg-white/30 text-white border-white/30 backdrop-blur-sm font-medium transition-all duration-300 hover:shadow-lg"
                        >
                          Learn more about AI Solutions
                        </Button>
                      </motion.div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section id="industries" className="py-20 relative">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-blue-500/5 animate-pulse"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-blue-500 mb-4">
              Industries We Serve
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Tailored AI solutions across diverse industries to drive innovation and growth
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left side - Beautiful Industry Image */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="group"
              >
                <Card className="h-full bg-gradient-to-br from-orange-500/90 to-purple-600/90 border-none text-white overflow-hidden relative transition-all duration-500 hover:shadow-2xl hover:shadow-orange-500/30">
                  {/* Animated background gradients */}
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-500/30 to-purple-500/30 opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
                  
                  {/* Floating animated orbs */}
                  <div className="absolute top-1/4 left-1/4 w-8 h-8 bg-white/10 rounded-full animate-pulse blur-sm"></div>
                  <div className="absolute bottom-1/3 right-1/4 w-6 h-6 bg-white/15 rounded-full animate-bounce" style={{animationDelay: '0.5s'}}></div>
                  <div className="absolute top-1/2 right-1/3 w-4 h-4 bg-white/20 rounded-full animate-ping" style={{animationDelay: '1s'}}></div>
                  
                  {/* Animated badge */}
                  <motion.div 
                    className="absolute top-4 right-4 text-xs font-medium bg-white/20 backdrop-blur-sm px-2 py-1 rounded-full"
                    animate={{ 
                      scale: [1, 1.1, 1],
                      opacity: [0.8, 1, 0.8]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    MULTI-INDUSTRY
                  </motion.div>
                  
                  <CardContent className="p-8 relative z-10 h-full flex flex-col justify-between">
                    <div>
                      <div className="mb-6">
                        <motion.div 
                          className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4 group-hover:bg-white/30 transition-all duration-500"
                          whileHover={{ 
                            rotate: 360,
                            scale: 1.1
                          }}
                          transition={{ 
                            duration: 0.8,
                            ease: "easeInOut"
                          }}
                        >
                          <motion.svg 
                            width="32" 
                            height="32" 
                            viewBox="0 0 24 24" 
                            fill="none" 
                            className="text-white"
                            animate={{ 
                              rotateY: [0, 360]
                            }}
                            transition={{
                              duration: 3,
                              repeat: Infinity,
                              ease: "linear"
                            }}
                          >
                            <circle cx="12" cy="12" r="3" fill="white"/>
                            <path d="M12 1v6m0 6v6m11-7h-6m-6 0H1" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                            <path d="M20.485 4.515l-4.24 4.24m-8.49 0l-4.24-4.24m4.24 12.728l-4.24 4.243m12.728-4.243l-4.243-4.242" stroke="white" strokeWidth="1" strokeLinecap="round"/>
                          </motion.svg>
                        </motion.div>
                        <h3 className="text-2xl font-bold mb-3">Cross-Industry Excellence</h3>
                        <p className="text-white/90 text-sm leading-relaxed mb-4">
                          From healthcare to finance, education to manufacturing - we deliver AI solutions that transform industries and drive sustainable growth.
                        </p>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2 text-sm text-white/80">
                        <div className="w-2 h-2 bg-white/60 rounded-full animate-pulse"></div>
                        <span>6+ Industries Served</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-white/80">
                        <div className="w-2 h-2 bg-white/60 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
                        <span>Custom Solutions for Each Sector</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-white/80">
                        <div className="w-2 h-2 bg-white/60 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
                        <span>Proven Track Record</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Right side - Industry Cards Grid */}
            <div className="lg:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Healthcare & Life Sciences */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <Card className="p-6 hover:shadow-xl hover:shadow-purple-500/20 transition-all duration-500 transform hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50">
                    <CardContent className="p-0">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-600/20 border border-purple-500/30">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-purple-500">
                            <path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="currentColor" strokeWidth="2" fill="none"/>
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-foreground mb-2">Healthcare & Life Sciences</h3>
                          <p className="text-sm text-muted-foreground">AI-powered solutions for patient care, medical research, and healthcare administration</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Financial Services */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <Card className="p-6 hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-500 transform hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50">
                    <CardContent className="p-0">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/20 border border-blue-500/30">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-blue-500">
                            <rect x="1" y="3" width="15" height="13" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
                            <path d="M16 8h4l3 5v6a2 2 0 0 1-2 2h-2" stroke="currentColor" strokeWidth="2" fill="none"/>
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-foreground mb-2">Financial Services</h3>
                          <p className="text-sm text-muted-foreground">Fintech solutions, fraud detection, and automated trading systems</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Education */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <Card className="p-6 hover:shadow-xl hover:shadow-green-500/20 transition-all duration-500 transform hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50">
                    <CardContent className="p-0">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 rounded-xl bg-gradient-to-br from-green-500/20 to-green-600/20 border border-green-500/30">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-green-500">
                            <path d="M22 10v6M2 10l10-5 10 5-10 5z" stroke="currentColor" strokeWidth="2" fill="none"/>
                            <path d="M6 12v5c3 3 9 3 12 0v-5" stroke="currentColor" strokeWidth="2" fill="none"/>
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-foreground mb-2">Education</h3>
                          <p className="text-sm text-muted-foreground">E-learning platforms, student analytics, and personalized learning experiences</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Manufacturing */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <Card className="p-6 hover:shadow-xl hover:shadow-orange-500/20 transition-all duration-500 transform hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50">
                    <CardContent className="p-0">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-600/20 border border-orange-500/30">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-orange-500">
                            <rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
                            <rect x="9" y="9" width="6" height="6" stroke="currentColor" strokeWidth="2" fill="none"/>
                            <path d="M9 1v6M15 1v6M9 17v6M15 17v6M1 9h6M17 9h6M1 15h6M17 15h6" stroke="currentColor" strokeWidth="2"/>
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-foreground mb-2">Manufacturing</h3>
                          <p className="text-sm text-muted-foreground">Industrial automation, predictive maintenance, and supply chain optimization</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Technology */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <Card className="p-6 hover:shadow-xl hover:shadow-cyan-500/20 transition-all duration-500 transform hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50">
                    <CardContent className="p-0">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 border border-cyan-500/30">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-cyan-500">
                            <circle cx="12" cy="12" r="3" fill="currentColor" opacity="0.2"/>
                            <path d="M12 1v6m0 6v6m11-7h-6m-6 0H1" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                            <path d="M20.485 4.515l-4.24 4.24m-8.49 0l-4.24-4.24m4.24 12.728l-4.24 4.243m12.728-4.243l-4.243-4.242" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-foreground mb-2">Technology</h3>
                          <p className="text-sm text-muted-foreground">Software development, cloud computing, and digital transformation solutions</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Retail & E-commerce */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <Card className="p-6 hover:shadow-xl hover:shadow-teal-500/20 transition-all duration-500 transform hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50">
                    <CardContent className="p-0">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 rounded-xl bg-gradient-to-br from-teal-500/20 to-teal-600/20 border border-teal-500/30">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-teal-500">
                            <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17M17 13v6a2 2 0 01-2 2H9a2 2 0 01-2 2v-6" stroke="currentColor" strokeWidth="2" fill="none"/>
                            <circle cx="9" cy="20" r="1" fill="currentColor"/>
                            <circle cx="20" cy="20" r="1" fill="currentColor"/>
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-foreground mb-2">Retail</h3>
                          <p className="text-sm text-muted-foreground">Personalized shopping experiences, inventory management, and customer analytics</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Additional Industries - shown when showAllIndustries is true */}
                {showAllIndustries && (
                  <>
                    {/* Automotive */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.1 }}
                      className="group"
                    >
                      <Card className="p-6 hover:shadow-xl hover:shadow-red-500/20 transition-all duration-500 transform hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50">
                        <CardContent className="p-0">
                          <div className="flex items-start space-x-4">
                            <div className="p-3 rounded-xl bg-gradient-to-br from-red-500/20 to-red-600/20 border border-red-500/30">
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-red-500">
                                <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9L18.4 10c-.4-.8-1.2-1.3-2.1-1.3H7.7c-.9 0-1.7.5-2.1 1.3l-2.1 1.1C2.7 11.3 2 12.1 2 13v3c0 .6.4 1 1 1h2" stroke="currentColor" strokeWidth="2" fill="none"/>
                                <circle cx="7" cy="17" r="2" stroke="currentColor" strokeWidth="2" fill="none"/>
                                <circle cx="17" cy="17" r="2" stroke="currentColor" strokeWidth="2" fill="none"/>
                              </svg>
                            </div>
                            <div className="flex-1">
                              <h3 className="text-lg font-bold text-foreground mb-2">Automotive</h3>
                              <p className="text-sm text-muted-foreground">Connected vehicles, autonomous driving systems, and smart transportation</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>

                    {/* Communications */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      className="group"
                    >
                      <Card className="p-6 hover:shadow-xl hover:shadow-indigo-500/20 transition-all duration-500 transform hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50">
                        <CardContent className="p-0">
                          <div className="flex items-start space-x-4">
                            <div className="p-3 rounded-xl bg-gradient-to-br from-indigo-500/20 to-indigo-600/20 border border-indigo-500/30">
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-indigo-500">
                                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" stroke="currentColor" strokeWidth="2" fill="none"/>
                              </svg>
                            </div>
                            <div className="flex-1">
                              <h3 className="text-lg font-bold text-foreground mb-2">Communications</h3>
                              <p className="text-sm text-muted-foreground">Telecommunications, messaging platforms, and communication infrastructure</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>

                    {/* Consumer Goods */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      className="group"
                    >
                      <Card className="p-6 hover:shadow-xl hover:shadow-pink-500/20 transition-all duration-500 transform hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50">
                        <CardContent className="p-0">
                          <div className="flex items-start space-x-4">
                            <div className="p-3 rounded-xl bg-gradient-to-br from-pink-500/20 to-pink-600/20 border border-pink-500/30">
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-pink-500">
                                <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17M17 13v6a2 2 0 01-2 2H9a2 2 0 01-2 2v-6" stroke="currentColor" strokeWidth="2" fill="none"/>
                                <circle cx="9" cy="20" r="1" fill="currentColor"/>
                                <circle cx="20" cy="20" r="1" fill="currentColor"/>
                              </svg>
                            </div>
                            <div className="flex-1">
                              <h3 className="text-lg font-bold text-foreground mb-2">Consumer Goods</h3>
                              <p className="text-sm text-muted-foreground">Product development, supply chain optimization, and customer insights</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>

                    {/* Energy & Utilities */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.4 }}
                      className="group"
                    >
                      <Card className="p-6 hover:shadow-xl hover:shadow-yellow-500/20 transition-all duration-500 transform hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50">
                        <CardContent className="p-0">
                          <div className="flex items-start space-x-4">
                            <div className="p-3 rounded-xl bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 border border-yellow-500/30">
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-yellow-500">
                                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="currentColor" strokeWidth="2" fill="none"/>
                              </svg>
                            </div>
                            <div className="flex-1">
                              <h3 className="text-lg font-bold text-foreground mb-2">Energy & Utilities</h3>
                              <p className="text-sm text-muted-foreground">Smart grid technology, renewable energy, and resource management</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>

                    {/* Construction & Real Estate */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.5 }}
                      className="group"
                    >
                      <Card className="p-6 hover:shadow-xl hover:shadow-amber-500/20 transition-all duration-500 transform hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50">
                        <CardContent className="p-0">
                          <div className="flex items-start space-x-4">
                            <div className="p-3 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-600/20 border border-amber-500/30">
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-amber-500">
                                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" stroke="currentColor" strokeWidth="2" fill="none"/>
                                <polyline points="9,22 9,12 15,12 15,22" stroke="currentColor" strokeWidth="2" fill="none"/>
                              </svg>
                            </div>
                            <div className="flex-1">
                              <h3 className="text-lg font-bold text-foreground mb-2">Construction & Real Estate</h3>
                              <p className="text-sm text-muted-foreground">Project management, property analytics, and smart building solutions</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>

                    {/* Media */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.6 }}
                      className="group"
                    >
                      <Card className="p-6 hover:shadow-xl hover:shadow-violet-500/20 transition-all duration-500 transform hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50">
                        <CardContent className="p-0">
                          <div className="flex items-start space-x-4">
                            <div className="p-3 rounded-xl bg-gradient-to-br from-violet-500/20 to-violet-600/20 border border-violet-500/30">
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-violet-500">
                                <polygon points="23 7 16 12 23 17 23 7" stroke="currentColor" strokeWidth="2" fill="none"/>
                                <rect x="1" y="5" width="15" height="14" rx="2" ry="2" stroke="currentColor" strokeWidth="2" fill="none"/>
                              </svg>
                            </div>
                            <div className="flex-1">
                              <h3 className="text-lg font-bold text-foreground mb-2">Media</h3>
                              <p className="text-sm text-muted-foreground">Content creation, digital publishing, and entertainment technology</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>

                    {/* Nonprofit */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.7 }}
                      className="group"
                    >
                      <Card className="p-6 hover:shadow-xl hover:shadow-emerald-500/20 transition-all duration-500 transform hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50">
                        <CardContent className="p-0">
                          <div className="flex items-start space-x-4">
                            <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-600/20 border border-emerald-500/30">
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-emerald-500">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke="currentColor" strokeWidth="2" fill="none"/>
                              </svg>
                            </div>
                            <div className="flex-1">
                              <h3 className="text-lg font-bold text-foreground mb-2">Nonprofit</h3>
                              <p className="text-sm text-muted-foreground">Fundraising platforms, volunteer management, and impact measurement</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>

                    {/* Professional Services */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.8 }}
                      className="group"
                    >
                      <Card className="p-6 hover:shadow-xl hover:shadow-slate-500/20 transition-all duration-500 transform hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50">
                        <CardContent className="p-0">
                          <div className="flex items-start space-x-4">
                            <div className="p-3 rounded-xl bg-gradient-to-br from-slate-500/20 to-slate-600/20 border border-slate-500/30">
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-slate-500">
                                <rect x="2" y="3" width="20" height="14" rx="2" ry="2" stroke="currentColor" strokeWidth="2" fill="none"/>
                                <line x1="8" y1="21" x2="16" y2="21" stroke="currentColor" strokeWidth="2"/>
                                <line x1="12" y1="17" x2="12" y2="21" stroke="currentColor" strokeWidth="2"/>
                              </svg>
                            </div>
                            <div className="flex-1">
                              <h3 className="text-lg font-bold text-foreground mb-2">Professional Services</h3>
                              <p className="text-sm text-muted-foreground">Consulting, legal tech, and business process automation</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>

                    {/* Public Sector */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.9 }}
                      className="group"
                    >
                      <Card className="p-6 hover:shadow-xl hover:shadow-stone-500/20 transition-all duration-500 transform hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50">
                        <CardContent className="p-0">
                          <div className="flex items-start space-x-4">
                            <div className="p-3 rounded-xl bg-gradient-to-br from-stone-500/20 to-stone-600/20 border border-stone-500/30">
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-stone-500">
                                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" stroke="currentColor" strokeWidth="2" fill="none"/>
                                <polyline points="9,22 9,12 15,12 15,22" stroke="currentColor" strokeWidth="2" fill="none"/>
                              </svg>
                            </div>
                            <div className="flex-1">
                              <h3 className="text-lg font-bold text-foreground mb-2">Public Sector</h3>
                              <p className="text-sm text-muted-foreground">Government services, civic technology, and public administration</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>

                    {/* Travel, Transportation & Hospitality */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 1.0 }}
                      className="group"
                    >
                      <Card className="p-6 hover:shadow-xl hover:shadow-sky-500/20 transition-all duration-500 transform hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50">
                        <CardContent className="p-0">
                          <div className="flex items-start space-x-4">
                            <div className="p-3 rounded-xl bg-gradient-to-br from-sky-500/20 to-sky-600/20 border border-sky-500/30">
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-sky-500">
                                <path d="M17.8 19.2L16 11l3.5-3.5C21 6 21 4 19 4s-3 2-4.5 3.5L11 16l-8.2 1.8c-.5.1-.8.6-.8 1.1s.3 1 .8 1.1L11 21.8c.5.1 1-.3 1.1-.8s-.3-1-.8-1.1L17.8 19.2z" stroke="currentColor" strokeWidth="2" fill="none"/>
                              </svg>
                            </div>
                            <div className="flex-1">
                              <h3 className="text-lg font-bold text-foreground mb-2">Travel, Transportation & Hospitality</h3>
                              <p className="text-sm text-muted-foreground">Booking systems, logistics optimization, and customer experience</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </>
                )}
              </div>

              {/* See More / See Less Button */}
              <div className="flex justify-center mt-8">
                <Button
                  onClick={() => setShowAllIndustries(!showAllIndustries)}
                  variant="outline"
                  className="border-blue-500/30 hover:border-blue-500/50 hover:bg-blue-500/10 transition-all duration-300 font-bold text-blue-500 hover:text-blue-400"
                >
                  {showAllIndustries ? (
                    <>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="mr-2">
                        <path d="m18 15-6-6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      Show Less
                    </>
                  ) : (
                    <>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="mr-2">
                        <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      See More Industries ({6} more)
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section id="resources" className="py-20 bg-card/20 backdrop-blur-sm relative">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 via-transparent to-purple-500/5 animate-pulse"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-blue-500 mb-4">
              Resources & Community
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to get started, learn, and connect with our community
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Documentation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <Card className="overflow-hidden hover:shadow-xl hover:shadow-indigo-500/20 transition-all duration-500 transform hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50">
                <div className="relative h-48 overflow-hidden">
                  <Image 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&crop=center&auto=format&q=80"
                    alt="Documentation"
                    width={400}
                    height={300}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/80 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <div className="p-2 rounded-lg bg-indigo-500/20 backdrop-blur-sm border border-indigo-500/30">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="currentColor" strokeWidth="2" fill="none"/>
                        <polyline points="14,2 14,8 20,8" stroke="currentColor" strokeWidth="2" fill="none"/>
                        <line x1="16" y1="13" x2="8" y2="13" stroke="currentColor" strokeWidth="2"/>
                        <line x1="16" y1="17" x2="8" y2="17" stroke="currentColor" strokeWidth="2"/>
                      </svg>
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-3">Documentation</h3>
                  <p className="text-muted-foreground mb-4">
                    Comprehensive guides, API references, and tutorials to help you get started with our platform.
                  </p>
                  <Button variant="outline" className="w-full group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                    View Docs
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* Discord Community */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="group"
            >
              <Card className="overflow-hidden hover:shadow-xl hover:shadow-purple-500/20 transition-all duration-500 transform hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50">
                <div className="relative h-48 overflow-hidden">
                  <Image 
                    src="https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop&crop=center&auto=format&q=80"
                    alt="Discord Community"
                    width={400}
                    height={300}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <div className="p-2 rounded-lg bg-purple-500/20 backdrop-blur-sm border border-purple-500/30">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="2" fill="none"/>
                      </svg>
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-3">Discord Community</h3>
                  <p className="text-muted-foreground mb-4">
                    Join our vibrant community of developers, get support, and share your projects.
                  </p>
                  <Button variant="outline" className="w-full group-hover:bg-purple-500 group-hover:text-white transition-colors">
                    Join Discord
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* Instagram */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="group"
            >
              <Card className="overflow-hidden hover:shadow-xl hover:shadow-pink-500/20 transition-all duration-500 transform hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50">
                <div className="relative h-48 overflow-hidden">
                  <Image 
                    src="https://images.unsplash.com/photo-1611262588024-d12430b98920?w=400&h=300&fit=crop&crop=center&auto=format&q=80"
                    alt="Instagram"
                    width={400}
                    height={300}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-pink-900/80 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <div className="p-2 rounded-lg bg-pink-500/20 backdrop-blur-sm border border-pink-500/30">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="currentColor" strokeWidth="2" fill="none"/>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" stroke="currentColor" strokeWidth="2" fill="none"/>
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                      </svg>
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-3">Instagram</h3>
                  <p className="text-muted-foreground mb-4">
                    Follow us for behind-the-scenes content, updates, and inspiration.
                  </p>
                  <Button variant="outline" className="w-full group-hover:bg-pink-500 group-hover:text-white transition-colors">
                    Follow Us
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* LinkedIn */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="group"
            >
              <Card className="overflow-hidden hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-500 transform hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50">
                <div className="relative h-48 overflow-hidden">
                  <Image 
                    src="https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=300&fit=crop&crop=center&auto=format&q=80"
                    alt="LinkedIn"
                    width={400}
                    height={300}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <div className="p-2 rounded-lg bg-blue-500/20 backdrop-blur-sm border border-blue-500/30">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" stroke="currentColor" strokeWidth="2" fill="none"/>
                        <rect x="2" y="9" width="4" height="12" stroke="currentColor" strokeWidth="2" fill="none"/>
                        <circle cx="4" cy="4" r="2" stroke="currentColor" strokeWidth="2" fill="none"/>
                      </svg>
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-3">LinkedIn</h3>
                  <p className="text-muted-foreground mb-4">
                    Connect with us for professional updates, insights, and industry news.
                  </p>
                  <Button variant="outline" className="w-full group-hover:bg-blue-500 group-hover:text-white transition-colors">
                    Connect
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* X (Twitter) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
              className="group"
            >
              <Card className="overflow-hidden hover:shadow-xl hover:shadow-slate-500/20 transition-all duration-500 transform hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50">
                <div className="relative h-48 overflow-hidden">
                  <Image 
                    src="https://images.unsplash.com/photo-1611605698335-8b1569810432?w=400&h=300&fit=crop&crop=center&auto=format&q=80"
                    alt="X (Twitter)"
                    width={400}
                    height={300}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <div className="p-2 rounded-lg bg-slate-500/20 backdrop-blur-sm border border-slate-500/30">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" fill="currentColor"/>
                      </svg>
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-3">X (Twitter)</h3>
                  <p className="text-muted-foreground mb-4">
                    Follow us for real-time updates, tech insights, and quick tips.
                  </p>
                  <Button variant="outline" className="w-full group-hover:bg-slate-500 group-hover:text-white transition-colors">
                    Follow @Omniweb
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* Pinterest */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
              className="group"
            >
              <Card className="overflow-hidden hover:shadow-xl hover:shadow-red-500/20 transition-all duration-500 transform hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50">
                <div className="relative h-48 overflow-hidden">
                  <Image 
                    src="https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400&h=300&fit=crop&crop=center&auto=format&q=80"
                    alt="Pinterest"
                    width={400}
                    height={300}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-red-900/80 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <div className="p-2 rounded-lg bg-red-500/20 backdrop-blur-sm border border-red-500/30">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none"/>
                        <path d="M8 12c0-2.21 1.79-4 4-4s4 1.79 4 4c0 1.657-.895 3.023-2.219 3.617-.575-.42-.781-1.2-.781-2.117 0-.8.312-1.5.312-1.5s.469 1.656-.469 2.594C11.938 15.5 11.5 14.5 11.5 13c0-1.5 1-2.5 2.5-2.5s2.5 1 2.5 2.5c0 2.5-2 4.5-4.5 4.5S7 15.5 7 13c0-3.314 2.686-6 6-6" stroke="currentColor" strokeWidth="2" fill="none"/>
                      </svg>
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-3">Pinterest</h3>
                  <p className="text-muted-foreground mb-4">
                    Discover design inspiration, project ideas, and creative solutions.
                  </p>
                  <Button variant="outline" className="w-full group-hover:bg-red-500 group-hover:text-white transition-colors">
                    Follow Boards
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-card/20 backdrop-blur-sm relative">
        {/* Subtle animated background */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-blue-500 mb-4">
              Pricing
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Choose the plan that&apos;s right for you.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {/* Web & Mobile Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <Card className="p-6 hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-500 transform hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50 h-full">
                <CardContent className="p-0 text-center">
                  <h3 className="text-xl font-bold text-foreground mb-4">Web & Mobile</h3>
                  <div className="mb-6">
                    <span className="text-3xl font-bold text-blue-500">$20</span>
                    <span className="text-muted-foreground">/mo</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-6">
                    Builder for web and mobile apps
                  </p>
                  <ul className="text-left space-y-3 mb-6">
                    <li className="flex items-center text-sm">
                      <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      Responsive Web Design
                    </li>
                    <li className="flex items-center text-sm">
                      <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      Mobile App Template
                    </li>
                    <li className="flex items-center text-sm">
                      <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      5 GB Storage
                    </li>
                    <li className="flex items-center text-sm">
                      <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      Email Support
                    </li>
                  </ul>
                  <Button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white">
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* AI Telephony Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="group"
            >
              <Card className="p-6 hover:shadow-xl hover:shadow-purple-500/20 transition-all duration-500 transform hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50 h-full">
                <CardContent className="p-0 text-center">
                  <h3 className="text-xl font-bold text-foreground mb-4">AI Telephony</h3>
                  <div className="mb-6">
                    <span className="text-3xl font-bold text-purple-500">$49.99</span>
                    <span className="text-muted-foreground">/mo</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-6">
                    AI-powered phone number and minutes
                  </p>
                  <ul className="text-left space-y-3 mb-6">
                    <li className="flex items-center text-sm">
                      <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      AI Voice Assistant
                    </li>
                    <li className="flex items-center text-sm">
                      <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      1000 Minutes/Month
                    </li>
                    <li className="flex items-center text-sm">
                      <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      Call Summary
                    </li>
                    <li className="flex items-center text-sm">
                      <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      24/7 Phone Support
                    </li>
                  </ul>
                  <Button className="w-full bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white">
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* Digital Marketing Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <Card className="p-6 hover:shadow-xl hover:shadow-orange-500/20 transition-all duration-500 transform hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50 h-full">
                <CardContent className="p-0 text-center">
                  <h3 className="text-xl font-bold text-foreground mb-4">Digital Marketing</h3>
                  <div className="mb-6">
                    <span className="text-3xl font-bold text-orange-500">$299</span>
                    <span className="text-muted-foreground">/mo</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-6">
                    SEO and one SMMA set up
                  </p>
                  <ul className="text-left space-y-3 mb-6">
                    <li className="flex items-center text-sm">
                      <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      Advanced SEO Tools
                    </li>
                    <li className="flex items-center text-sm">
                      <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      Social Media Setup
                    </li>
                    <li className="flex items-center text-sm">
                      <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      Affiliate Program Setup
                    </li>
                    <li className="flex items-center text-sm">
                      <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      Performance Analytics
                    </li>
                  </ul>
                  <Button className="w-full bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white">
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* AI Solutions Plan - Popular */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="group relative"
            >
              {/* Popular badge */}
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
                <span className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 py-1 rounded-full text-xs font-bold">
                  POPULAR
                </span>
              </div>
              <Card className="p-6 hover:shadow-xl hover:shadow-cyan-500/20 transition-all duration-500 transform hover:scale-105 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 backdrop-blur-sm border-2 border-cyan-500/30 h-full">
                <CardContent className="p-0 text-center">
                  <h3 className="text-xl font-bold text-foreground mb-4">AI Solutions</h3>
                  <div className="mb-6">
                    <span className="text-3xl font-bold text-cyan-500">$350</span>
                    <span className="text-muted-foreground">/mo</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-6">
                    Web & mobile builder, AI telephony, marketing
                  </p>
                  <ul className="text-left space-y-3 mb-6">
                    <li className="flex items-center text-sm">
                      <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      Everything in Other Plans
                    </li>
                    <li className="flex items-center text-sm">
                      <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      AI Chatbot Integration
                    </li>
                    <li className="flex items-center text-sm">
                      <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      Custom AI Solutions
                    </li>
                    <li className="flex items-center text-sm">
                      <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      Priority Support
                    </li>
                  </ul>
                  <Button className="w-full bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-white">
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Additional pricing info */}
          <motion.div 
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <p className="text-muted-foreground mb-4">
              All plans include a 14-day free trial. No credit card required.
            </p>
            <Button variant="outline" size="lg">
              Compare All Features
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 relative">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-transparent to-purple-500/5 animate-pulse"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-blue-500 mb-6">
                About Us
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                In today&apos;s digital-first world, businesses need more than just a basic online presence to thrive. 
                <strong className="text-foreground"> Exceptional web design</strong> creates the first impression that converts visitors into customers. 
                <strong className="text-foreground"> Mobile optimization</strong> ensures you reach the 60% of users browsing on their phones. 
                <strong className="text-foreground"> AI implementation</strong> streamlines operations, personalizes customer experiences, and provides competitive advantages. 
                <strong className="text-foreground"> Effective marketing</strong> amplifies your message across the right channels to drive sustainable growth.
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                That&apos;s where we come in. We specialize in creating cutting-edge AI solutions that drive business growth and enhance customer experiences. Our team combines technical expertise with strategic thinking to deliver results that matter. From custom web applications to intelligent chatbots and comprehensive digital marketing strategies, we provide end-to-end solutions tailored to your unique business needs.
              </p>
              <Button size="lg">
                Learn More About Us
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative aspect-square rounded-lg overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="Modern business team collaborating with technology and AI solutions"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-500/20 to-transparent"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SEO Services Teaser */}
      <section className="py-20 bg-gradient-to-r from-blue-500/90 to-blue-600/90 text-white relative overflow-hidden">
        {/* Animated background patterns */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-400/30 to-purple-500/30 opacity-60 animate-pulse"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-white/10 rounded-full blur-xl animate-bounce" style={{animationDelay: '0s'}}></div>
          <div className="absolute top-3/4 right-1/4 w-24 h-24 bg-white/10 rounded-full blur-xl animate-bounce" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-1/2 left-3/4 w-20 h-20 bg-white/10 rounded-full blur-xl animate-bounce" style={{animationDelay: '0.5s'}}></div>
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Boost Your Online Presence
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Our SEO and digital marketing services help you reach more customers and grow your business online.
            </p>
            <Button variant="secondary" size="lg">
              Get Started
              <TrendingUp className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="border-t bg-background py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {/* Company Info */}
            <div className="lg:col-span-1">
              <h3 className="text-xl font-bold text-blue-500 mb-4">Omniweb</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Transforming businesses with innovative AI and development solutions. We help companies leverage cutting-edge technology to drive growth and enhance customer experiences.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-muted-foreground">
                  <Mail className="h-4 w-4 text-blue-500" />
                  <span className="text-sm">hello@omniweb.com</span>
                </div>
                <div className="flex items-center space-x-3 text-muted-foreground">
                  <Phone className="h-4 w-4 text-blue-500" />
                  <span className="text-sm">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3 text-muted-foreground">
                  <MapPin className="h-4 w-4 text-blue-500" />
                  <span className="text-sm">San Francisco, CA</span>
                </div>
                <div className="flex items-center space-x-3 text-muted-foreground">
                  <Clock className="h-4 w-4 text-blue-500" />
                  <span className="text-sm">Mon-Fri 9AM-6PM PST</span>
                </div>
              </div>
            </div>
            
            {/* Services */}
            <div>
              <h4 className="text-lg font-semibold text-blue-500 mb-4">Services</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li><a href="#services" className="hover:text-blue-500 transition-colors text-sm">Web Development</a></li>
                <li><a href="#services" className="hover:text-blue-500 transition-colors text-sm">Mobile App Development</a></li>
                <li><a href="#services" className="hover:text-blue-500 transition-colors text-sm">AI Chatbots</a></li>
                <li><a href="#services" className="hover:text-blue-500 transition-colors text-sm">Voice Technology</a></li>
                <li><a href="#services" className="hover:text-blue-500 transition-colors text-sm">Digital Marketing</a></li>
                <li><a href="#services" className="hover:text-blue-500 transition-colors text-sm">SEO Optimization</a></li>
                <li><a href="#services" className="hover:text-blue-500 transition-colors text-sm">Cloud Solutions</a></li>
              </ul>
            </div>
            
            {/* Industries */}
            <div>
              <h4 className="text-lg font-semibold text-blue-500 mb-4">Industries</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li><a href="#industries" className="hover:text-blue-500 transition-colors text-sm">Healthcare</a></li>
                <li><a href="#industries" className="hover:text-blue-500 transition-colors text-sm">Financial Services</a></li>
                <li><a href="#industries" className="hover:text-blue-500 transition-colors text-sm">Education</a></li>
                <li><a href="#industries" className="hover:text-blue-500 transition-colors text-sm">Manufacturing</a></li>
                <li><a href="#industries" className="hover:text-blue-500 transition-colors text-sm">Retail & E-commerce</a></li>
                <li><a href="#industries" className="hover:text-blue-500 transition-colors text-sm">Real Estate</a></li>
              </ul>
            </div>
            
            {/* Company & Resources */}
            <div>
              <h4 className="text-lg font-semibold text-blue-500 mb-4">Company</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li><a href="#about" className="hover:text-blue-500 transition-colors text-sm">About Us</a></li>
                <li><a href="#contact" className="hover:text-blue-500 transition-colors text-sm">Contact</a></li>
                <li><a href="#" className="hover:text-blue-500 transition-colors text-sm">Careers</a></li>
                <li><a href="/blog" className="hover:text-blue-500 transition-colors text-sm">Blog</a></li>
                <li><a href="#resources" className="hover:text-blue-500 transition-colors text-sm">Resources</a></li>
                <li><a href="#" className="hover:text-blue-500 transition-colors text-sm">Case Studies</a></li>
                <li><a href="#" className="hover:text-blue-500 transition-colors text-sm">Press Kit</a></li>
              </ul>
            </div>
          </div>
          
          {/* Social Media & Newsletter */}
          <div className="border-t pt-8 mb-8">
            <div className="flex flex-col lg:flex-row justify-between items-center space-y-6 lg:space-y-0">
              <div className="text-center lg:text-left">
                <h4 className="text-lg font-semibold text-blue-500 mb-2">Stay Connected</h4>
                <p className="text-muted-foreground text-sm">Follow us for the latest updates and insights</p>
              </div>
              
              {/* Social Media Icons */}
              <div className="flex space-x-4">
                <Button variant="outline" size="icon" className="hover:bg-blue-500 hover:text-white transition-colors">
                  <span className="sr-only">Discord</span>
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
                  </svg>
                </Button>
                <Button variant="outline" size="icon" className="hover:bg-pink-500 hover:text-white transition-colors">
                  <Instagram className="h-4 w-4" />
                  <span className="sr-only">Instagram</span>
                </Button>
                <Button variant="outline" size="icon" className="hover:bg-black hover:text-white transition-colors">
                  <Twitter className="h-4 w-4" />
                  <span className="sr-only">X (Twitter)</span>
                </Button>
                <Button variant="outline" size="icon" className="hover:bg-blue-600 hover:text-white transition-colors">
                  <Linkedin className="h-4 w-4" />
                  <span className="sr-only">LinkedIn</span>
                </Button>
                <Button variant="outline" size="icon" className="hover:bg-red-500 hover:text-white transition-colors">
                  <span className="sr-only">Pinterest</span>
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.374 0 0 5.374 0 12s5.374 12 12 12 12-5.374 12-12S18.626 0 12 0zm0 19c-.721 0-1.418-.109-2.073-.312.286-.465.713-1.227.87-1.835l.437-1.664c.229.436.895.813 1.604.813 2.11 0 3.542-1.92 3.542-4.484 0-1.941-1.645-3.757-4.147-3.757-3.116 0-4.686 2.236-4.686 4.106 0 1.13.428 2.14 1.346 2.52.15.062.231.035.267-.095.025-.092.166-.661.23-.914.088-.347.054-.468-.19-.77-.531-.658-.869-1.494-.869-2.69 0-3.464 2.59-6.566 6.744-6.566 3.677 0 5.704 2.246 5.704 5.246 0 3.947-1.747 7.28-4.343 7.28-1.428 0-2.495-1.18-2.153-2.625.41-1.723 1.204-3.58 1.204-4.82 0-1.113-.598-2.042-1.837-2.042-1.456 0-2.625 1.507-2.625 3.527 0 1.285.434 2.155.434 2.155s-1.491 6.295-1.748 7.397c-.514 2.207-.077 4.906-.04 5.178.022.161.227.2.32.078.135-.174 1.877-2.327 2.458-4.466.164-.606.938-3.668.938-3.668.464.884 1.821 1.663 3.263 1.663 4.295 0 7.211-3.906 7.211-9.138C23.25 4.006 18.093.5 12 .5z"/>
                  </svg>
                </Button>
              </div>
            </div>
          </div>
          
          {/* Bottom Footer */}
          <div className="border-t pt-6">
            <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
              <div className="text-center lg:text-left">
                <p className="text-muted-foreground text-sm">&copy; 2025 Omniweb. All rights reserved.</p>
              </div>
              <div className="flex flex-wrap justify-center lg:justify-end space-x-6 text-sm text-muted-foreground">
                <a href="#" className="hover:text-blue-500 transition-colors">Terms of Use</a>
                <a href="#" className="hover:text-blue-500 transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-blue-500 transition-colors">Cookie Policy</a>
                <a href="#" className="hover:text-blue-500 transition-colors">Accessibility</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
