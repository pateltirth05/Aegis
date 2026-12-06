import Groq from "groq-sdk";
import { LLMProvider ,ChatMessage} from "../types/ai.types.js";

const groq=new Groq({
    apiKey:process.env.GROQ_API
})

export const groqprovider:LLMProvider={
    async generateResponse(messages:ChatMessage[]):Promise<string>{
        const response=await groq.chat.completions.create({
            model:"llama-3.3-70b-versatile",
            messages,
            temperature:0.7
        })
        return response.choices[0]?message?content??"";
    },
}