import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Navigation from "@/components/Navigation";
import { Briefcase } from "lucide-react";
import { generateCollegeRecommendations } from "@/utils/recommendationEngine";
import type { CollegeStudentInput } from "@/types/career";

const skillOptions = [
  { id: 'programming', label: 'Programming & Development' },
  { id: 'algorithms', label: 'Data Structures & Algorithms' },
  { id: 'analysis', label: 'Data Analysis' },
  { id: 'mathematics', label: 'Mathematics & Statistics' },
  { id: 'design', label: 'UI/UX Design' },
  { id: 'communication', label: 'Communication & Presentation' },
  { id: 'leadership', label: 'Leadership & Management' },
  { id: 'sql', label: 'SQL & Databases' },
  { id: 'python', label: 'Python' },
  { id: 'excel', label: 'Excel & Data Tools' },
  { id: 'git', label: 'Git & Version Control' },
  { id: 'system-administration', label: 'System Administration' },
];

const CollegePath = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    degree: '',
    specialization: '',
    careerGoal: '',
    internships: '',
  });
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

  const toggleSkill = (id: string) => {
    setSelectedSkills(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.degree || !formData.specialization || selectedSkills.length === 0 || !formData.careerGoal) {
      alert('Please fill in all required fields');
      return;
    }

    const input: CollegeStudentInput = {
      degree: formData.degree,
      specialization: formData.specialization,
      skills: selectedSkills,
      internships: formData.internships.split(',').map(i => i.trim()).filter(i => i),
      careerGoal: formData.careerGoal,
    };

    const recommendations = generateCollegeRecommendations(input);
    
    navigate('/results', { 
      state: { 
        recommendations, 
        userType: 'college',
        input 
      } 
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto max-w-4xl py-12 px-4">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary/10 rounded-full mb-4">
            <Briefcase className="h-8 w-8 text-secondary" />
          </div>
          <h1 className="text-4xl font-bold mb-4">College Student Path</h1>
          <p className="text-muted-foreground text-lg">
            Share your background and goals to discover your ideal career path
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Education Background */}
          <Card className="shadow-[var(--shadow-card)]">
            <CardHeader>
              <CardTitle>Educational Background</CardTitle>
              <CardDescription>Tell us about your current degree</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="degree">Current Degree *</Label>
                <Input
                  id="degree"
                  name="degree"
                  placeholder="e.g., B.Tech, B.Sc, BCA, BBA"
                  value={formData.degree}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="specialization">Specialization *</Label>
                <Input
                  id="specialization"
                  name="specialization"
                  placeholder="e.g., Computer Science, Mathematics, Information Technology"
                  value={formData.specialization}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </CardContent>
          </Card>

          {/* Skills Section */}
          <Card className="shadow-[var(--shadow-card)]">
            <CardHeader>
              <CardTitle>Your Skills *</CardTitle>
              <CardDescription>Select all skills you have or are learning (minimum 1 required)</CardDescription>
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

          {/* Experience & Goals */}
          <Card className="shadow-[var(--shadow-card)]">
            <CardHeader>
              <CardTitle>Experience & Career Goals</CardTitle>
              <CardDescription>Help us understand your background and aspirations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="internships">Internships or Courses Completed</Label>
                <Input
                  id="internships"
                  name="internships"
                  placeholder="e.g., Web Development Intern, Google Analytics Course (comma-separated)"
                  value={formData.internships}
                  onChange={handleInputChange}
                />
                <p className="text-xs text-muted-foreground">Separate multiple entries with commas</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="careerGoal">Career Goal *</Label>
                <Textarea
                  id="careerGoal"
                  name="careerGoal"
                  placeholder="e.g., I want to become a software developer at a tech company, or I'm interested in data analysis and business intelligence"
                  value={formData.careerGoal}
                  onChange={handleInputChange}
                  rows={4}
                  required
                />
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
              variant="secondary"
              className="flex-1"
              size="lg"
              disabled={!formData.degree || !formData.specialization || selectedSkills.length === 0 || !formData.careerGoal}
            >
              Get My Career Recommendations
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CollegePath;
