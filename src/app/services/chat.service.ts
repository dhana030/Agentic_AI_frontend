import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ChatRequest, ChatResponse, Message } from '../../models/chat.model';


@Injectable({
  providedIn: 'root'
})
export class ChatService {

  private http = inject(HttpClient);

  send(messages: Message[]) {

    const request: ChatRequest = {

      messages

    };

    return this.http.post<ChatResponse>(
      "http://localhost:8000/chat",
      request
    );

  }

}