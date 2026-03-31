import { CommonModule } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-not-found',
  imports: [CommonModule, RouterLink],
  templateUrl: './not-found.html',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  styleUrl: './not-found.css',
})
export class NotFound {

}
