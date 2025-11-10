import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, CheckCircle, AlertCircle } from "lucide-react";
import type { CareerRecommendation } from "@/types/career";

interface RecommendationCardProps {
  recommendation: CareerRecommendation;
}

const RecommendationCard = ({ recommendation }: RecommendationCardProps) => {
  const getDemandColor = (level: string) => {
    switch (level) {
      case 'high':
        return 'bg-secondary text-secondary-foreground';
      case 'medium':
        return 'bg-accent text-accent-foreground';
      case 'low':
        return 'bg-destructive/10 text-destructive';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getDemandLabel = (level: string) => {
    switch (level) {
      case 'high':
        return 'High Demand';
      case 'medium':
        return 'Medium Demand';
      case 'low':
        return 'Low Demand';
      default:
        return 'Unknown';
    }
  };

  return (
    <Card className="shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-hover)] transition-all duration-300 hover:scale-[1.02] bg-gradient-to-br from-card to-card/50">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <CardTitle className="text-2xl mb-2">{recommendation.title}</CardTitle>
            <CardDescription className="text-base">{recommendation.description}</CardDescription>
          </div>
          <div className="text-right flex-shrink-0">
            <div className="text-3xl font-bold text-primary mb-1">{recommendation.score.toFixed(1)}</div>
            <div className="text-xs text-muted-foreground">Match Score</div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Demand Level */}
        <div className="flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-primary" />
          <Badge className={getDemandColor(recommendation.demandLevel)}>
            {getDemandLabel(recommendation.demandLevel)}
            {recommendation.demandPercentage && ` (≈${recommendation.demandPercentage}% growth)`}
          </Badge>
        </div>

        {/* Rationale */}
        <div className="bg-muted/50 p-3 rounded-lg">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">Why this match: </span>
            {recommendation.rationale}
          </p>
        </div>

        {/* Missing Skills */}
        {recommendation.missingSkills && recommendation.missingSkills.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-semibold flex items-center gap-2 text-accent">
              <AlertCircle className="h-4 w-4" />
              Skills to Develop
            </h4>
            <div className="flex flex-wrap gap-2">
              {recommendation.missingSkills.map((skill, index) => (
                <Badge key={index} variant="outline" className="border-accent/50">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Required Skills */}
        {recommendation.requiredSkills && recommendation.requiredSkills.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-semibold flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-secondary" />
              Key Skills Required
            </h4>
            <div className="flex flex-wrap gap-2">
              {recommendation.requiredSkills.map((skill, index) => (
                <Badge key={index} variant="secondary">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Next Steps */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold">Next Steps to Take</h4>
          <ul className="space-y-2">
            {recommendation.nextSteps.map((step, index) => (
              <li key={index} className="flex gap-2 text-sm">
                <span className="text-primary font-semibold flex-shrink-0">{index + 1}.</span>
                <span className="text-muted-foreground">{step}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Certifications for College Students */}
        {'certifications' in recommendation && recommendation.certifications && Array.isArray(recommendation.certifications) && (
          <div className="space-y-2">
            <h4 className="text-sm font-semibold">Recommended Certifications</h4>
            <div className="flex flex-wrap gap-2">
              {(recommendation.certifications as string[]).map((cert, index) => (
                <Badge key={index} variant="outline" className="border-primary/50">
                  {cert}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default RecommendationCard;
