export interface Message {

  role: string;

  content: string;

}

export interface ChatRequest {

  messages: Message[];

}

export interface ChatResponse {

  answer: string;

}