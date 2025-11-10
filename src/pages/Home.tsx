import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, Briefcase, TrendingUp, Target } from "lucide-react";
import Navigation from "@/components/Navigation";

const Home = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
            <Target className="h-4 w-4" />
            <span className="text-sm font-medium">AI-Powered Career Planning</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-primary to-secondary bg-clip-text text-transparent">
            Build Your Future Career Path
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Get personalized career recommendations based on your interests, skills, and goals. 
            Discover the perfect path with AI-driven insights and actionable next steps.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <CheckIcon />
              <span>Free forever</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <CheckIcon />
              <span>Instant results</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <CheckIcon />
              <span>Industry insights</span>
            </div>
          </div>
        </div>
      </section>

      {/* Choose Your Path Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Choose Your Path</h2>
            <p className="text-muted-foreground">
              Select the option that best describes your current situation
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* School Student Card */}
            <Card className="shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-hover)] transition-all duration-300 hover:scale-[1.02] bg-gradient-to-br from-card to-card/50 border-2 hover:border-primary/50">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <GraduationCap className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">School Student</CardTitle>
                <CardDescription>For students in 10th or 12th grade</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground text-center mb-6">
                  Discover the right degree and specialization based on your interests and skills
                </p>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-2">
                    <CheckIcon />
                    <span>Degree recommendations (B.Tech, BSc, BCA, etc.)</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckIcon />
                    <span>Specialization guidance (AI, Data Science, etc.)</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckIcon />
                    <span>College preparation roadmap</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckIcon />
                    <span>Course and project suggestions</span>
                  </div>
                </div>

                <Link to="/school-path" className="block">
                  <Button className="w-full" size="lg">
                    Start Planning
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* College Student Card */}
            <Card className="shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-hover)] transition-all duration-300 hover:scale-[1.02] bg-gradient-to-br from-card to-card/50 border-2 hover:border-primary/50">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-4">
                  <Briefcase className="h-8 w-8 text-secondary" />
                </div>
                <CardTitle className="text-2xl">College Student</CardTitle>
                <CardDescription>For undergraduate students</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground text-center mb-6">
                  Plan your next career step with job roles, certifications, and growth projections
                </p>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-2">
                    <CheckIcon />
                    <span>Personalized job role recommendations</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckIcon />
                    <span>Industry demand forecasts</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckIcon />
                    <span>Certification and internship guidance</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckIcon />
                    <span>Skill gap analysis</span>
                  </div>
                </div>

                <Link to="/college-path" className="block">
                  <Button className="w-full" size="lg" variant="secondary">
                    Explore Careers
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Use Career Path Builder?</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Personalized Matches</h3>
              <p className="text-sm text-muted-foreground">
                Get recommendations tailored to your unique interests, skills, and goals
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="font-semibold mb-2">Future Demand Insights</h3>
              <p className="text-sm text-muted-foreground">
                See projected industry growth and demand for each career path
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                <Briefcase className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-semibold mb-2">Actionable Roadmap</h3>
              <p className="text-sm text-muted-foreground">
                Get clear next steps including courses, certifications, and projects
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const CheckIcon = () => (
  <svg className="h-5 w-5 text-secondary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

export default Home;
