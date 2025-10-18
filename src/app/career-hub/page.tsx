"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import AnimatedBackground from "@/components/AnimatedBackground";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Sparkles, 
  TrendingUp, 
  Target, 
  FileText, 
  Upload,
  Brain,
  Award,
  Zap,
  ChevronRight,
  BarChart3
} from "lucide-react";
import Link from "next/link";

export default function CareerIntelligenceHub() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("bearer_token");
    if (!token) {
      router.push("/login?redirect=/career-hub");
      return;
    }

    // Fetch user data
    fetch("/api/users/me", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        if (data.user) {
          setUser(data.user);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  const features = [
    {
      icon: <Brain className="w-6 h-6" />,
      title: "AI Resume Analysis",
      description: "Get instant AI-powered insights on your resume quality and improvements",
      action: "Analyze Resume",
      href: "#analyze"
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Skill Gap Detection",
      description: "Identify missing skills for your dream job with visual radar charts",
      action: "Check Skills",
      href: "#skills"
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "ATS Score Checker",
      description: "See how well your resume performs against Applicant Tracking Systems",
      action: "Check ATS Score",
      href: "#ats"
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Career Progress",
      description: "Track your skill growth, projects, and learning journey over time",
      action: "View Progress",
      href: "#progress"
    }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      <AnimatedBackground />
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-600 dark:text-purple-400 text-sm font-medium animate-fade-in">
              <Brain className="w-4 h-4" />
              AI-Powered Career Intelligence
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight animate-fade-in-up">
              Your Personal
              <br />
              <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Career Intelligence Hub
              </span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in-up animation-delay-100">
              Analyze your resume, detect skill gaps, get AI-powered suggestions, 
              and track your career progress—all in one intelligent dashboard.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="relative py-8 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="p-6 bg-gradient-to-br from-purple-500/10 to-purple-600/5 border-purple-500/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Resume Score</p>
                  <p className="text-3xl font-bold text-purple-600">--</p>
                </div>
                <FileText className="w-8 h-8 text-purple-600/50" />
              </div>
            </Card>
            
            <Card className="p-6 bg-gradient-to-br from-blue-500/10 to-blue-600/5 border-blue-500/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">ATS Score</p>
                  <p className="text-3xl font-bold text-blue-600">--</p>
                </div>
                <Award className="w-8 h-8 text-blue-600/50" />
              </div>
            </Card>
            
            <Card className="p-6 bg-gradient-to-br from-cyan-500/10 to-cyan-600/5 border-cyan-500/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Skills Added</p>
                  <p className="text-3xl font-bold text-cyan-600">--</p>
                </div>
                <Target className="w-8 h-8 text-cyan-600/50" />
              </div>
            </Card>
            
            <Card className="p-6 bg-gradient-to-br from-green-500/10 to-green-600/5 border-green-500/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Growth Rate</p>
                  <p className="text-3xl font-bold text-green-600">--</p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-600/50" />
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Main Features Grid */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <Card 
                key={index}
                className="p-8 border-border/50 bg-card/50 backdrop-blur-sm hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10 hover:-translate-y-1 cursor-pointer group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500/10 to-blue-500/10 flex items-center justify-center text-purple-600 dark:text-purple-400">
                    {feature.icon}
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-purple-600 transition-colors" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{feature.description}</p>
                <Button 
                  variant="ghost" 
                  className="w-full justify-start text-purple-600 hover:text-purple-700 hover:bg-purple-500/10"
                  asChild
                >
                  <Link href={feature.href}>
                    <Zap className="w-4 h-4 mr-2" />
                    {feature.action}
                  </Link>
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Upload Resume Section */}
      <section id="analyze" className="relative py-12 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl">
          <Card className="p-12 text-center bg-gradient-to-br from-purple-500/10 via-blue-500/10 to-cyan-500/10 border-purple-500/20">
            <Upload className="w-16 h-16 mx-auto mb-6 text-purple-600 dark:text-purple-400" />
            <h2 className="text-3xl font-bold mb-4">
              Start Your Career Analysis
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Upload your resume or select an existing one to get instant AI-powered insights, 
              skill gap analysis, and personalized improvement suggestions.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8"
              >
                <Upload className="w-5 h-5 mr-2" />
                Upload Resume
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                asChild
              >
                <Link href="/dashboard">
                  <FileText className="w-5 h-5 mr-2" />
                  Select from Dashboard
                </Link>
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* Coming Soon Sections Placeholders */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl space-y-12">
          {/* Skill Gap Analyzer Placeholder */}
          <div id="skills" className="scroll-mt-20">
            <Card className="p-8 border-dashed border-2 border-purple-500/30 bg-purple-500/5">
              <div className="text-center space-y-4">
                <Target className="w-12 h-12 mx-auto text-purple-600 dark:text-purple-400" />
                <h3 className="text-2xl font-bold">Skill Gap Analyzer</h3>
                <p className="text-muted-foreground">
                  Visual radar charts showing your skill coverage vs. target role requirements
                </p>
                <p className="text-sm text-purple-600">Analyzing your skills...</p>
              </div>
            </Card>
          </div>

          {/* ATS Score Section Placeholder */}
          <div id="ats" className="scroll-mt-20">
            <Card className="p-8 border-dashed border-2 border-blue-500/30 bg-blue-500/5">
              <div className="text-center space-y-4">
                <Award className="w-12 h-12 mx-auto text-blue-600 dark:text-blue-400" />
                <h3 className="text-2xl font-bold">ATS Score Checker</h3>
                <p className="text-muted-foreground">
                  Comprehensive analysis of how your resume performs with ATS systems
                </p>
                <p className="text-sm text-blue-600">Ready to analyze...</p>
              </div>
            </Card>
          </div>

          {/* Career Progress Placeholder */}
          <div id="progress" className="scroll-mt-20">
            <Card className="p-8 border-dashed border-2 border-cyan-500/30 bg-cyan-500/5">
              <div className="text-center space-y-4">
                <BarChart3 className="w-12 h-12 mx-auto text-cyan-600 dark:text-cyan-400" />
                <h3 className="text-2xl font-bold">Career Progress Graph</h3>
                <p className="text-muted-foreground">
                  Track your skill growth, projects, and learning journey over time
                </p>
                <p className="text-sm text-cyan-600">Building your timeline...</p>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}