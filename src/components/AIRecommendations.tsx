"use client";

import React, { useState } from "react";
import { CalculatedSubject } from "@/lib/grading";
import { generateStudyRecommendations } from "@/ai/flows/generate-study-recommendations";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, Loader2, BookOpenCheck, ChevronRight } from "lucide-react";

interface AIRecommendationsProps {
  studentName: string;
  results: CalculatedSubject[];
}

export default function AIRecommendations({ studentName, results }: AIRecommendationsProps) {
  const [recommendations, setRecommendations] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    try {
      const formattedScores = results.map(r => ({
        subject: r.name,
        score: Math.round(r.finalScore)
      }));
      
      const response = await generateStudyRecommendations({
        studentName,
        subjectScores: formattedScores
      });
      
      setRecommendations(response.recommendations);
    } catch (error) {
      console.error("AI Generation failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="border-none shadow-2xl bg-gradient-to-br from-primary via-primary/90 to-accent text-white overflow-hidden animate-in fade-in zoom-in duration-700">
      <CardHeader className="relative overflow-hidden pt-8">
        <div className="absolute top-0 right-0 p-12 opacity-10 scale-150 pointer-events-none">
          <Sparkles className="h-32 w-32" />
        </div>
        <div className="flex items-center gap-3 relative z-10">
          <div className="p-2 bg-white/20 backdrop-blur-md rounded-lg">
            <Sparkles className="h-6 w-6 text-yellow-300" />
          </div>
          <CardTitle className="text-2xl font-bold">AI Study Personalization</CardTitle>
        </div>
        <CardDescription className="text-white/80 relative z-10">
          Let GradeWise Pro AI analyze performance gaps and suggest a winning study strategy.
        </CardDescription>
      </CardHeader>
      
      <CardContent className="relative z-10">
        {!recommendations ? (
          <div className="py-12 flex flex-col items-center text-center space-y-6">
            <div className="bg-white/10 rounded-full p-6 animate-pulse">
              <BookOpenCheck className="h-12 w-12 text-white/50" />
            </div>
            <p className="max-w-md text-white/80 leading-relaxed">
              Our AI engine is ready to evaluate {studentName}'s scores across 10 subjects and generate a personalized learning roadmap.
            </p>
            <Button 
              onClick={handleGenerate} 
              disabled={isLoading}
              className="bg-yellow-400 hover:bg-yellow-500 text-primary font-bold h-12 px-8 rounded-full shadow-lg shadow-black/20 hover:scale-105 transition-all"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Analyzing Academic Data...
                </>
              ) : (
                <>
                  Generate Recommendations
                  <ChevronRight className="ml-2 h-5 w-5" />
                </>
              )}
            </Button>
          </div>
        ) : (
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 animate-in fade-in slide-in-from-bottom-4">
            <div className="prose prose-invert max-w-none">
              <div className="whitespace-pre-wrap text-sm leading-relaxed space-y-4">
                {recommendations}
              </div>
            </div>
            <div className="mt-8 flex justify-center">
              <Button 
                variant="outline" 
                onClick={() => setRecommendations(null)}
                className="bg-white/10 hover:bg-white/20 border-white/20 text-white rounded-full"
              >
                Start New Analysis
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
