import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-project-nav',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './project-nav.component.html',
  styleUrls: ['./project-nav.component.scss']
})
export class ProjectNavComponent {
  constructor(public auth: AuthService) {}

  has(perm: string) {
    return this.auth.hasPermission(perm);
  }

  hasAny() {
    return this.has('film-details') || this.has('script-details') || this.has('proposed-projects');
  }
}
