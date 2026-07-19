import {
  Component,
  ElementRef,
  ViewChild
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgZone } from '@angular/core';

import { ChatService } from '../../services/chat.service';
import { Message } from '../../../models/chat.model';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './chat.html',
  styleUrl: './chat.css'
})
export class Chat {

  //-------------------------------
  // UI References
  //-------------------------------

  @ViewChild('chatContainer')
  chatContainer!: ElementRef;

  //-------------------------------
  // Variables
  //-------------------------------

  input: string = '';

  messages: Message[] = [];

  isLoading: boolean = false;

  errorMessage: string = '';

  //-------------------------------
  // Constructor
  //-------------------------------

  constructor(
    private chatService: ChatService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  //-------------------------------
  // Main Function
  //-------------------------------

  send() {

    if (!this.validateInput()) {
      return;
    }

    this.addUserMessage();

    this.callAI();

  }

  //-------------------------------
  // Feature 1
  // Validate Input
  //-------------------------------

  private validateInput(): boolean {

    if (!this.input.trim()) {
      return false;
    }

    if (this.isLoading) {
      return false;
    }

    return true;

  }

  //-------------------------------
  // Feature 2
  // Add User Message
  //-------------------------------

  private addUserMessage(): void {

    this.messages = [

    ...this.messages,

    {

        role:'user',

        content:this.input

    }

];


console.log("Messages =", this.messages);

    this.scrollToBottom();

  }

  //-------------------------------
  // Feature 3
  // Call Gemini API
  //-------------------------------

  private callAI(): void {
    console.log("Calling AI...");

    this.isLoading = true;

    this.errorMessage = '';

    const chatHistory = [...this.messages];

    this.input = '';

    this.chatService
      .send(chatHistory)
      .subscribe({

        next: (response) => {
          console.log("AI Response:", response);
          this.zone.run(() => {


          this.addAssistantMessage(response.answer);

        });
        },


        error: (error) => {
          console.error("API Error:", error);
          this.handleError();

        }

      });

  }

  //-------------------------------
  // Feature 4
  // Add AI Response
  //-------------------------------

  private addAssistantMessage(answer: string): void {

    console.log("Before Push", this.messages);

    this.messages = [

    ...this.messages,

    {

        role:'assistant',

        content:answer

    }

];
    console.log("Messages =", this.messages);

    console.log("After Push", this.messages);

    this.isLoading = false;

    console.log("Loading:", this.isLoading);

    this.scrollToBottom();this.cdr.detectChanges();
    this.cdr.detectChanges();

  }

  //-------------------------------
  // Feature 5
  // Handle API Error
  //-------------------------------

  private handleError(): void {

    this.isLoading = false;

    this.errorMessage =
      'Unable to connect to AI. Please try again.';

  }

  //-------------------------------
  // Feature 6
  // Auto Scroll
  //-------------------------------

  private scrollToBottom(): void {

    setTimeout(() => {

      if (this.chatContainer) {

        this.chatContainer.nativeElement.scrollTop =
          this.chatContainer.nativeElement.scrollHeight;

      }

    });

  }

  //-------------------------------
  // Feature 7
  // Clear Chat
  //-------------------------------

  clearChat(): void {

    this.messages = [];

    this.errorMessage = '';

  }

}