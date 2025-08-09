"use client"

import { ArrowRight, Code, Users, MessageSquare, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function CommunityHub() {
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
        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-purple-500/10"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-3 rounded-xl bg-gradient-to-br from-violet-500/20 to-purple-600/20 border border-violet-500/30">
                  <Users className="h-8 w-8 text-violet-500" />
                </div>
                <span className="text-sm font-semibold text-violet-500 uppercase tracking-wide">Developer Community</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Community Hub
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Join thousands of developers sharing knowledge, collaborating on projects, and building the future of web development together.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700">
                  Join Community
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button variant="outline" size="lg">
                  Browse Discussions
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
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3"
                  alt="Developer Community"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-violet-500/20 to-transparent"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Community Features */}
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
              Connect & Collaborate
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to engage with our vibrant developer community
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 text-center hover:shadow-lg transition-all duration-300">
                <CardContent className="p-0">
                  <MessageSquare className="h-12 w-12 text-violet-500 mx-auto mb-4" />
                  <h3 className="text-lg font-bold mb-3">Discussion Forums</h3>
                  <p className="text-muted-foreground text-sm">Ask questions, share insights, and get help from experienced developers.</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 text-center hover:shadow-lg transition-all duration-300">
                <CardContent className="p-0">
                  <Code className="h-12 w-12 text-violet-500 mx-auto mb-4" />
                  <h3 className="text-lg font-bold mb-3">Code Sharing</h3>
                  <p className="text-muted-foreground text-sm">Share code snippets, review projects, and collaborate on open source.</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 text-center hover:shadow-lg transition-all duration-300">
                <CardContent className="p-0">
                  <Calendar className="h-12 w-12 text-violet-500 mx-auto mb-4" />
                  <h3 className="text-lg font-bold mb-3">Events & Meetups</h3>
                  <p className="text-muted-foreground text-sm">Join virtual events, workshops, and local developer meetups.</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 text-center hover:shadow-lg transition-all duration-300">
                <CardContent className="p-0">
                  <Users className="h-12 w-12 text-violet-500 mx-auto mb-4" />
                  <h3 className="text-lg font-bold mb-3">Mentorship</h3>
                  <p className="text-muted-foreground text-sm">Connect with mentors or become one to guide the next generation.</p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Community Stats */}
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
                Thriving Community
              </h2>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-violet-500 mb-2">15K+</div>
                  <div className="text-muted-foreground text-sm">Active Members</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-violet-500 mb-2">2.5K</div>
                  <div className="text-muted-foreground text-sm">Weekly Discussions</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-violet-500 mb-2">500+</div>
                  <div className="text-muted-foreground text-sm">Code Repositories</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-violet-500 mb-2">98%</div>
                  <div className="text-muted-foreground text-sm">Problem Resolution Rate</div>
                </div>
              </div>
              <p className="text-muted-foreground">
                Our community is built on collaboration, learning, and mutual support. Join developers from around the world who are passionate about creating amazing digital experiences.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="relative aspect-video rounded-2xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3"
                  alt="Community Collaboration"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-violet-500/20 to-transparent"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Recent Activity */}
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
              Recent Community Activity
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Stay up to date with the latest discussions and contributions
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                type: "Discussion",
                title: "Best practices for Next.js 15 app directory structure",
                author: "Sarah Chen",
                replies: 23,
                time: "2 hours ago",
                tags: ["Next.js", "Architecture"]
              },
              {
                type: "Code Share",
                title: "React hook for managing complex form state",
                author: "Mike Johnson",
                replies: 15,
                time: "4 hours ago",
                tags: ["React", "Hooks"]
              },
              {
                type: "Question",
                title: "How to optimize Azure Container Apps for production?",
                author: "Alex Rodriguez",
                replies: 8,
                time: "6 hours ago",
                tags: ["Azure", "DevOps"]
              },
              {
                type: "Event",
                title: "Weekly Frontend Workshop: Advanced CSS Grid",
                author: "Community Team",
                replies: 42,
                time: "1 day ago",
                tags: ["Workshop", "CSS"]
              }
            ].map((activity, index) => (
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
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        activity.type === 'Discussion' ? 'bg-blue-100 text-blue-600' :
                        activity.type === 'Code Share' ? 'bg-green-100 text-green-600' :
                        activity.type === 'Question' ? 'bg-yellow-100 text-yellow-600' :
                        'bg-purple-100 text-purple-600'
                      }`}>
                        {activity.type}
                      </span>
                      <span className="text-xs text-muted-foreground">{activity.time}</span>
                    </div>
                    <h3 className="text-lg font-bold mb-2">{activity.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3">by {activity.author}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-1">
                        {activity.tags.map((tag, tagIndex) => (
                          <span key={tagIndex} className="text-xs bg-violet-100 text-violet-600 px-2 py-1 rounded">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span className="text-sm text-muted-foreground">{activity.replies} replies</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Guidelines */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Community Guidelines
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Simple principles that help us maintain a welcoming and productive environment
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                title: "Be Respectful", 
                desc: "Treat all community members with kindness and respect, regardless of experience level.",
                icon: "🤝"
              },
              { 
                title: "Share Knowledge", 
                desc: "Help others learn by sharing your experiences, code, and insights generously.",
                icon: "📚"
              },
              { 
                title: "Stay On Topic", 
                desc: "Keep discussions relevant to development, technology, and professional growth.",
                icon: "🎯"
              },
              { 
                title: "Search First", 
                desc: "Before asking questions, search existing discussions to avoid duplicates.",
                icon: "🔍"
              },
              { 
                title: "Give Credit", 
                desc: "Always attribute code, ideas, and resources to their original creators.",
                icon: "👏"
              },
              { 
                title: "Have Fun", 
                desc: "Enjoy the journey of learning and building together with fellow developers.",
                icon: "🎉"
              }
            ].map((guideline, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl mb-4">{guideline.icon}</div>
                <h3 className="text-xl font-bold mb-3">{guideline.title}</h3>
                <p className="text-muted-foreground">{guideline.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-violet-500/90 to-purple-500/90 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Join Our Community?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Connect with thousands of developers, share your knowledge, and accelerate your growth in a supportive environment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary">
                Join Community Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-violet-500">
                Browse Discussions
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
