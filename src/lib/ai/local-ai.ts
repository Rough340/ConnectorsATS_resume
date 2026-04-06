import { pipeline } from '@huggingface/transformers';

let model: any = null;

export const getModel = async () => {
    if (model) return model;
    
    // We'll use a very small, quantized model for bullet/summary generation
    // Xenova/LaMini-Flan-T5-77M is only ~100MB and fits our needs
    model = await pipeline('text2text-generation', 'Xenova/LaMini-Flan-T5-77M');
    return model;
};

export const optimizeSummary = async (role: string, skills: string[], achievement: string) => {
    const generator = await getModel();
    const prompt = `Generate a professional resume summary for a ${role}. 
                   Include skills: ${skills.join(', ')}. 
                   Key achievement: ${achievement}. 
                   Make it concise and impactful.`;
    
    const output = await generator(prompt, {
        max_new_tokens: 150,
        temperature: 0.7,
    });

    return output[0].generated_text;
};

export const optimizeBullet = async (experience: string) => {
    const generator = await getModel();
    const prompt = `Rewrite this resume experience into a high-impact bullet point using action verbs and measurable results: "${experience}"`;
    
    const output = await generator(prompt, {
        max_new_tokens: 100,
        temperature: 0.6,
    });

    return output[0].generated_text;
};
