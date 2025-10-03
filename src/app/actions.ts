'use server';

import { brainstormContentIdeas } from '@/ai/flows/brainstorm-content-ideas';
import { z } from 'zod';

const formSchema = z.object({
  service: z.string().min(2, { message: 'Service must be at least 2 characters.' }),
  niche: z.string().min(2, { message: 'Niche must be at least 2 characters.' }),
});

export type FormState = {
  message: string;
  fields?: Record<string, string>;
  issues?: string[];
  data?: string[];
};

export async function generateContentIdeasAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = formSchema.safeParse({
    service: formData.get('service'),
    niche: formData.get('niche'),
  });

  if (!validatedFields.success) {
    const { errors } = validatedFields.error;
    return {
      message: 'There was an error with your submission.',
      issues: errors.map((issue) => issue.message),
    };
  }

  try {
    const result = await brainstormContentIdeas(validatedFields.data);
    if (result.contentIdeas.length === 0) {
      return {
        message: 'The AI could not generate ideas for this input. Please try different keywords.',
        data: [],
      };
    }
    return {
      message: 'Success!',
      data: result.contentIdeas,
    };
  } catch (error) {
    console.error(error);
    return {
      message: 'Failed to generate content ideas. Please try again later.',
    };
  }
}
