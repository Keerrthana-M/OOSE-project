import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import Navigation from "@/components/Navigation";
import { GraduationCap } from "lucide-react";
import { generateSchoolRecommendations } from "@/utils/recommendationEngine";
import type { SchoolStudentInput } from "@/types/career";

const interestOptions = [
  { id: 'programming', label: 'Programming & Coding' },
  { id: 'technology', label: 'Technology & Innovation' },
  { id: 'mathematics', label: 'Mathematics & Statistics' },
  { id: 'analysis', label: 'Data Analysis' },
  { id: 'design', label: 'Design & Creativity' },
  { id: 'business', label: 'Business & Entrepreneurship' },
  { id: 'security', label: 'Cybersecurity' },
  { id: 'creativity', label: 'Creative Arts' },
];

const skillOptions = [
  { id: 'problem-solving', label: 'Problem Solving' },
  { id: 'logical-thinking', label: 'Logical Thinking' },
  { id: 'analytical-thinking', label: 'Analytical Thinking' },
  { id: 'creativity', label: 'Creativity & Innovation' },
  { id: 'communication', label: 'Communication Skills' },
  { id: 'attention-to-detail', label: 'Attention to Detail' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'teamwork', label: 'Teamwork & Collaboration' },
];

const SchoolPath = () => {
  const navigate = useNavigate();
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

  const toggleInterest = (id: string) => {
    setSelectedInterests(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const toggleSkill = (id: string) => {
    setSelectedSkills(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (selectedInterests.length === 0 || selectedSkills.length === 0) {
      alert('Please select at least one interest and one skill');
      return;
    }

    const input: SchoolStudentInput = {
      interests: selectedInterests,
      skills: selectedSkills,
    };

    const recommendations = generateSchoolRecommendations(input);
    
    navigate('/results', { 
      state: { 
        recommendations, 
        userType: 'school',
        input 
      } 
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto max-w-4xl py-12 px-4">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
            <GraduationCap className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold mb-4">School Student Path</h1>
          <p className="text-muted-foreground text-lg">
            Tell us about your interests and skills to get personalized degree recommendations
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Interests Section */}
          <Card className="shadow-[var(--shadow-card)]">
            <CardHeader>
              <CardTitle>What are your interests?</CardTitle>
              <CardDescription>Select all that apply (minimum 1 required)</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 gap-4">
                {interestOptions.map((interest) => (
                  <div key={interest.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={interest.id}
                      checked={selectedInterests.includes(interest.id)}
                      onCheckedChange={() => toggleInterest(interest.id)}
                    />
                    <Label
                      htmlFor={interest.id}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                    >
                      {interest.label}
                    </Label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Skills Section */}
          <Card className="shadow-[var(--shadow-card)]">
            <CardHeader>
              <CardTitle>What are your strengths?</CardTitle>
              <CardDescription>Select all skills that describe you best (minimum 1 required)</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 gap-4">
                {skillOptions.map((skill) => (
                  <div key={skill.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={skill.id}
                      checked={selectedSkills.includes(skill.id)}
                      onCheckedChange={() => toggleSkill(skill.id)}
                    />
                    <Label
                      htmlFor={skill.id}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                    >
                      {skill.label}
                    </Label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Submit Button */}
          <div className="flex gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate('/')}
              className="flex-1"
            >
              Back to Home
            </Button>
            <Button
              type="submit"
              className="flex-1"
              size="lg"
              disabled={selectedInterests.length === 0 || selectedSkills.length === 0}
            >
              Get My Recommendations
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SchoolPath;
