import Navigation from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, TrendingUp, Users, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto max-w-5xl py-12 px-4">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6">About Career Path Builder</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            An AI-powered platform helping students discover their ideal career paths 
            with personalized recommendations and actionable guidance
          </p>
        </div>

        {/* Mission Section */}
        <Card className="shadow-[var(--shadow-card)] mb-8">
          <CardHeader>
            <CardTitle className="text-2xl">Our Mission</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground space-y-4">
            <p>
              Career Path Builder was created to solve a common challenge faced by students: 
              choosing the right educational path and career direction in an ever-changing job market.
            </p>
            <p>
              We believe that every student deserves access to intelligent career guidance that 
              considers their unique interests, skills, and goals. Our platform uses advanced 
              matching algorithms to provide personalized recommendations backed by real industry data.
            </p>
          </CardContent>
        </Card>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card className="shadow-[var(--shadow-card)]">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-2">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>For School Students</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              <p>
                Helping 10th and 12th graders identify the right degree programs and specializations 
                based on their interests and strengths. Get recommendations for courses, projects, 
                and activities to prepare for college success.
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-[var(--shadow-card)]">
            <CardHeader>
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-2">
                <Users className="h-6 w-6 text-secondary" />
              </div>
              <CardTitle>For College Students</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              <p>
                Guiding undergraduates toward promising career paths with detailed job role recommendations, 
                certification guidance, skill gap analysis, and industry demand forecasts to help you 
                make informed decisions about your future.
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-[var(--shadow-card)]">
            <CardHeader>
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-2">
                <TrendingUp className="h-6 w-6 text-accent" />
              </div>
              <CardTitle>Industry Insights</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              <p>
                All recommendations include projected demand growth percentages based on industry reports 
                and market trends. Understand which fields are growing and where opportunities lie in 
                the coming years.
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-[var(--shadow-card)]">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-2">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Actionable Roadmaps</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              <p>
                Every recommendation comes with concrete next steps including specific courses, 
                certifications, projects, and activities. No vague advice—just clear actions you can 
                take today to advance your career goals.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* How It Works Section */}
        <Card className="shadow-[var(--shadow-card)] mb-8">
          <CardHeader>
            <CardTitle className="text-2xl">How It Works</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                1
              </div>
              <div>
                <h3 className="font-semibold mb-2">Choose Your Path</h3>
                <p className="text-muted-foreground">
                  Select whether you're a school student planning for college or a college student 
                  planning your career.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                2
              </div>
              <div>
                <h3 className="font-semibold mb-2">Share Your Profile</h3>
                <p className="text-muted-foreground">
                  Tell us about your interests, skills, educational background, and career goals 
                  through our simple questionnaire.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                3
              </div>
              <div>
                <h3 className="font-semibold mb-2">Get Recommendations</h3>
                <p className="text-muted-foreground">
                  Receive personalized career or degree recommendations with match scores, rationale, 
                  demand forecasts, and detailed next steps.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                4
              </div>
              <div>
                <h3 className="font-semibold mb-2">Take Action</h3>
                <p className="text-muted-foreground">
                  Follow the roadmap of courses, certifications, projects, and activities to prepare 
                  for your chosen path and build a competitive profile.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-br from-primary/10 via-background to-secondary/10 rounded-lg p-12">
          <h2 className="text-3xl font-bold mb-4">Ready to Build Your Future?</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Start your journey today with personalized career recommendations tailored to your unique profile
          </p>
          <Button size="lg" onClick={() => navigate('/')}>
            Get Started Now
          </Button>
        </div>
      </div>
    </div>
  );
};

export default About;
