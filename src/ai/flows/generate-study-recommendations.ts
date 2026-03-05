'use server';
/**
 * @fileOverview A GenAI tool that analyzes a student's final scores across subjects
 * and provides personalized study recommendations.
 *
 * - generateStudyRecommendations - A function that handles the generation of study recommendations.
 * - GenerateStudyRecommendationsInput - The input type for the generateStudyRecommendations function.
 * - GenerateStudyRecommendationsOutput - The return type for the generateStudyRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateStudyRecommendationsInputSchema = z.object({
  studentName: z.string().describe("The student's name."),
  subjectScores: z
    .array(
      z.object({
        subject: z.string().describe('The name of the subject.'),
        score: z
          .number()
          .min(0)
          .max(100)
          .describe('The final score for the subject, out of 100.'),
      })
    )
    .describe('An array of objects, each containing a subject name and its final score.'),
});
export type GenerateStudyRecommendationsInput = z.infer<
  typeof GenerateStudyRecommendationsInputSchema
>;

const GenerateStudyRecommendationsOutputSchema = z.object({
  recommendations: z
    .string()
    .describe(
      'Personalized study recommendations, including strategies and concepts to review for areas of weakness.'
    ),
});
export type GenerateStudyRecommendationsOutput = z.infer<
  typeof GenerateStudyRecommendationsOutputSchema
>;

export async function generateStudyRecommendations(
  input: GenerateStudyRecommendationsInput
): Promise<GenerateStudyRecommendationsOutput> {
  return generateStudyRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateStudyRecommendationsPrompt',
  input: {schema: GenerateStudyRecommendationsInputSchema},
  output: {schema: GenerateStudyRecommendationsOutputSchema},
  prompt: `You are an AI assistant designed to provide personalized study recommendations for students.
Analyze the provided student's scores across various subjects.
Identify subjects where the student performed poorly (e.g., typically below 70% or 60% indicates a need for improvement, but use your best judgment).
For each subject identified as a weakness, provide specific, actionable study strategies and concepts to review to improve performance.
If the student performed well in all subjects, offer encouraging words and suggestions for advanced learning or maintaining their excellent performance.
The recommendations should be encouraging, constructive, and tailored to the student.
Format the output as a clear, multi-paragraph text.

Student Name: {{{studentName}}}
Subject Scores:
{{#each subjectScores}}
- {{subject}}: {{score}}/100
{{/each}}`,
});

const generateStudyRecommendationsFlow = ai.defineFlow(
  {
    name: 'generateStudyRecommendationsFlow',
    inputSchema: GenerateStudyRecommendationsInputSchema,
    outputSchema: GenerateStudyRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
