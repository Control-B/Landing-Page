"use client"

import { ArrowRight, FileText, Download, Calendar, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function TechnicalDocumentation() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="text-2xl font-bold text-blue-500">Omniweb</Link>
            <div className="flex items-center space-x-4">
              <Link href="/#resources" className="text-blue-500 hover:text-blue-400 transition-colors">Back to Resources</Link>
              <Button asChild>
                <Link href="/#contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-amber-500/10"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-3 rounded-xl bg-gradient-to-br from-orange-500/20 to-amber-600/20 border border-orange-500/30">
                  <FileText className="h-8 w-8 text-orange-500" />
                </div>
                <span className="text-sm font-semibold text-orange-500 uppercase tracking-wide">Documentation Hub</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Technical Documentation
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Comprehensive technical guides, API documentation, best practices, and implementation resources to help you build faster and more efficiently.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700">
                  Browse Documentation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button variant="outline" size="lg">
                  Download All PDFs
                  <Download className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative aspect-square rounded-2xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3"
                  alt="Technical Documentation"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-orange-500/20 to-transparent"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-card/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Documentation Categories
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Find the exact technical information you need, organized by topic and difficulty level
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "API Documentation",
                desc: "Complete REST API references with examples, authentication guides, and SDK documentation.",
                icon: "🔗",
                docs: 24,
                popular: true
              },
              {
                title: "Framework Guides",
                desc: "Step-by-step implementation guides for React, Next.js, Vue, Angular, and more.",
                icon: "⚛️",
                docs: 18,
                popular: false
              },
              {
                title: "Cloud Deployment",
                desc: "Azure, AWS, and Google Cloud deployment guides with CI/CD pipeline setup.",
                icon: "☁️",
                docs: 15,
                popular: true
              },
              {
                title: "Database Integration",
                desc: "Setup guides for PostgreSQL, MongoDB, Redis, and other database systems.",
                icon: "🗄️",
                docs: 12,
                popular: false
              },
              {
                title: "Security Best Practices",
                desc: "Authentication, authorization, encryption, and security hardening guides.",
                icon: "🔒",
                docs: 20,
                popular: true
              },
              {
                title: "Mobile Development",
                desc: "React Native, Flutter, and PWA development documentation and tutorials.",
                icon: "📱",
                docs: 16,
                popular: false
              }
            ].map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 hover:shadow-lg transition-all duration-300 relative">
                  {category.popular && (
                    <div className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs px-2 py-1 rounded-full">
                      Popular
                    </div>
                  )}
                  <CardContent className="p-0">
                    <div className="text-4xl mb-4">{category.icon}</div>
                    <h3 className="text-xl font-bold mb-3">{category.title}</h3>
                    <p className="text-muted-foreground mb-4">{category.desc}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-orange-500">{category.docs} documents</span>
                      <Button variant="ghost" size="sm">
                        Browse <ArrowRight className="ml-1 h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Search & Tools */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Smart Documentation Search
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Find exactly what you&apos;re looking for with our AI-powered search that understands context and intent.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <Search className="h-5 w-5 text-orange-500" />
                  <span>Intelligent search with auto-completion</span>
                </div>
                <div className="flex items-center space-x-3">
                  <FileText className="h-5 w-5 text-orange-500" />
                  <span>Code snippets with syntax highlighting</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Download className="h-5 w-5 text-orange-500" />
                  <span>Downloadable PDF and markdown formats</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Calendar className="h-5 w-5 text-orange-500" />
                  <span>Regular updates and version tracking</span>
                </div>
              </div>

              <div className="relative">
                <input
                  type="text"
                  placeholder="Search documentation..."
                  className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="relative aspect-video rounded-2xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3"
                  alt="Documentation Interface"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-orange-500/20 to-transparent"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Popular Docs */}
      <section className="py-20 bg-card/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Most Popular Documentation
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The most accessed and helpful documentation from our community
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Getting Started with Next.js 15",
                desc: "Complete setup guide for Next.js 15 with TypeScript, Tailwind CSS, and deployment to Azure.",
                downloads: "2.3k",
                updated: "2 days ago",
                difficulty: "Beginner"
              },
              {
                title: "Azure Container Apps Deployment",
                desc: "Step-by-step guide to deploying containerized applications on Azure Container Apps.",
                downloads: "1.8k",
                updated: "1 week ago",
                difficulty: "Intermediate"
              },
              {
                title: "REST API Security Best Practices",
                desc: "Comprehensive security implementation guide for production-ready APIs.",
                downloads: "3.1k",
                updated: "3 days ago",
                difficulty: "Advanced"
              },
              {
                title: "React Performance Optimization",
                desc: "Advanced techniques for optimizing React applications for better performance.",
                downloads: "2.7k",
                updated: "5 days ago",
                difficulty: "Advanced"
              }
            ].map((doc, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-0">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-lg font-bold">{doc.title}</h3>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        doc.difficulty === 'Beginner' ? 'bg-green-100 text-green-600' :
                        doc.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-600' :
                        'bg-red-100 text-red-600'
                      }`}>
                        {doc.difficulty}
                      </span>
                    </div>
                    <p className="text-muted-foreground mb-4">{doc.desc}</p>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center space-x-4">
                        <span>{doc.downloads} downloads</span>
                        <span>Updated {doc.updated}</span>
                      </div>
                      <Button variant="ghost" size="sm">
                        <FileText className="mr-1 h-4 w-4" />
                        Read
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500/90 to-amber-500/90 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Need Custom Documentation?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              We can create tailored documentation and guides specifically for your project and team needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary">
                Request Custom Docs
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-orange-500">
                Join Documentation Team
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
