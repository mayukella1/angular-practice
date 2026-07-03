import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule, RouterOutlet } from '@angular/router';
import {MatSidenavModule} from "@angular/material/sidenav";
import {MatListModule} from "@angular/material/list";
import { DashbaordHeaderComponent } from '../dashbaord-header/dashbaord-header.component';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-dashbaord-layout',
  standalone:true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterModule,
    MatIconModule,
    MatSidenavModule,
    MatListModule,
    MatToolbarModule,
    DashbaordHeaderComponent
  ],
  templateUrl: './dashbaord-layout.component.html',
  styleUrl: './dashbaord-layout.component.scss'
})
export class DashbaordLayoutComponent {
 openMenu = true;
 isExpanded = true;
}
