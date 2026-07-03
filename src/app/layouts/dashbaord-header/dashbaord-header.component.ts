import { Component } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatToolbar } from "@angular/material/toolbar";
import { MatMenu, MatMenuItem, MatMenuTrigger } from "@angular/material/menu";

@Component({
  selector: 'app-dashbaord-header',
  imports: [
     MatIcon,
    MatToolbar,
    MatMenuTrigger,
    MatIconButton,
    MatMenu,
    MatMenuItem
  ],
  templateUrl: './dashbaord-header.component.html',
  styleUrl: './dashbaord-header.component.scss'
})
export class DashbaordHeaderComponent {

}
