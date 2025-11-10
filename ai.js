import { GoogleGenerativeAI } from "@google/generative-ai";

const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients that a user has and suggests a recipe they could make with some or all of those ingredients. You don't need to use every ingredient they mention in your recipe. The recipe can include additional ingredients they didn't mention, but try not to include extra ingredients whenever possible try to limit to the specified ingredients only. Format your response in markdown to make it easier to render to a web page
`;

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

export async function getRecipe(ingredientsArr) {
    const ingredientsString = ingredientsArr.join(", ");

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const fullPrompt = `${SYSTEM_PROMPT} I have ${ingredientsString}. Please give me a recipe you'd recommend I make!`;

    try {
        const result = await model.generateContent(fullPrompt);
        const response = await result.response;
        const text = response.text();
        return text;
    } catch (error) {
        console.error("Error getting recipe from Gemini:", error);
        return "Sorry, I couldn't get a recipe for you right now. Please try again later.";
    }
}