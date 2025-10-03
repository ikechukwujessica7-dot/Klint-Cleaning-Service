"use client";

import { useEffect, useState, useTransition } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { Download, Lightbulb, Loader2, Sparkles } from 'lucide-react';

import { generateContentIdeasAction, type FormState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { LogoUploader } from './logo-uploader';

const initialState: FormState = {
  message: '',
  data: [],
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto" variant="default">
      {pending ? <Loader2 className="animate-spin" /> : <Sparkles />}
      <span>{pending ? 'Generating...' : 'Generate Ideas'}</span>
    </Button>
  );
}

export function ContentGenerator() {
  const [state, formAction] = useFormState(generateContentIdeasAction, initialState);
  const [ideas, setIdeas] = useState<string[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message === 'Success!') {
      setIdeas(state.data || []);
    } else if (state.message && state.message !== 'Success!') {
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: state.message,
      });
    }
  }, [state, toast]);

  const handleDownloadCsv = () => {
    const csvHeader = "Content Idea\n";
    const csvContent = 'data:text/csv;charset=utf-8,' + csvHeader + ideas.map(idea => `"${idea.replace(/"/g, '""')}"`).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'klint_cleaning_content_ideas.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="container py-8">
      <div className="max-w-3xl mx-auto space-y-8">
        <form action={formAction}>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-3xl">Brainstorm Content Ideas</CardTitle>
              <CardDescription>
                Describe your service and niche, and let our AI generate marketing content ideas for you.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-8">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="service">Service / Skill</Label>
                    <Input id="service" name="service" placeholder="e.g., Residential Cleaning" required />
                    {state.issues?.map((issue, i) => issue.includes('Service') && <p key={i} className="text-sm text-destructive">{issue}</p>)}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="niche">Niche</Label>
                    <Input id="niche" name="niche" placeholder="e.g., Cleaning" defaultValue="Cleaning" required />
                    {state.issues?.map((issue, i) => issue.includes('Niche') && <p key={i} className="text-sm text-destructive">{issue}</p>)}
                  </div>
                </div>
                <div>
                  <LogoUploader />
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end bg-muted/50 py-4 px-6 rounded-b-lg">
              <SubmitButton />
            </CardFooter>
          </Card>
        </form>

        {ideas.length > 0 && (
          <Card className="animate-in fade-in-50" key={ideas.join('')}>
            <CardHeader>
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div className='space-y-1'>
                  <CardTitle className="font-headline text-2xl">Generated Ideas</CardTitle>
                  <CardDescription>Here are some content ideas for your brand.</CardDescription>
                </div>
                <Button variant="outline" size="sm" onClick={handleDownloadCsv}>
                  <Download />
                  <span>Download CSV</span>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {ideas.map((idea, index) => (
                  <Card key={index} className="flex flex-col items-center justify-center p-4 text-center aspect-square shadow-md hover:shadow-xl transition-shadow bg-card">
                    <Lightbulb className="w-8 h-8 mb-4 text-accent" />
                    <p className="font-semibold text-card-foreground">{idea}</p>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
