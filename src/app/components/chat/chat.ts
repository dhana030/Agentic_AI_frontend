import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Message } from '../../../models/chat.model';

import { ChatService } from '../../services/chat.service';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.html',
  styleUrl: './chat.css'
})
export class Chat {

  input = '';

  messages: Message[] = [];

  constructor(private chatService: ChatService) {}

  send() {

    if (!this.input.trim())
        return;

    this.messages.push({

        role: "user",

        content: this.input

    });

    this.chatService

        .send(this.messages)

        .subscribe(res => {

            this.messages.push({

                role: "assistant",

                content: res.answer

            });

        });

    this.input = "";

}

}