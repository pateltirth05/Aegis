export interface ChatMessage{
    role:"system" | "user" | "assistant"
    content:string
}

export interface LLMProvider{
    generateResponse(message:ChatMessage[]):Promise<string>;
}