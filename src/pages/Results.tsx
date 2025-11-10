import { useLocation, useNavigate, Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import RecommendationCard from "@/components/RecommendationCard";
import { ArrowLeft, Sparkles } from "lucide-react";

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { recommendations, userType } = location.state || {};

  if (!recommendations || !userType) {
    return <Navigate to="/" replace />;
  }

  const isSchoolPath = userType === 'school';

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto max-w-6xl py-12 px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-medium">Your Personalized Recommendations</span>
          </div>
          
          <h1 className="text-4xl font-bold mb-4">
            {isSchoolPath ? 'Your Recommended Degree Paths' : 'Your Career Path Options'}
          </h1>
          
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {isSchoolPath 
              ? 'Based on your interests and skills, here are the best degree paths for you'
              : 'Based on your background and goals, here are the best career opportunities for you'
            }
          </p>
        </div>

        {/* Recommendations */}
        <div className="space-y-8 mb-12">
          {recommendations.map((recommendation: any, index: number) => (
            <RecommendationCard key={index} recommendation={recommendation} />
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            variant="outline"
            size="lg"
            onClick={() => navigate(isSchoolPath ? '/school-path' : '/college-path')}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Try Different Inputs
          </Button>
          <Button
            size="lg"
            onClick={() => navigate('/')}
          >
            Back to Home
          </Button>
        </div>

        {/* Info Box */}
        <div className="mt-12 bg-muted/50 border border-border rounded-lg p-6 text-center">
          <p className="text-sm text-muted-foreground">
            💡 <span className="font-semibold">Pro Tip:</span> These recommendations are based on current industry trends 
            and demand forecasts. Remember that the job market evolves, so continuous learning and adapting 
            to new technologies is key to long-term success.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Results;
