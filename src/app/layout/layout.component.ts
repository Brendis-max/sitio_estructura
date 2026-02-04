import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { BreadcrumbComponent } from '../component/shared/breadcrumb/breadcrumb.component';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterModule, BreadcrumbComponent],
  templateUrl: './layout.component.html',
})
export class LayoutComponent {}
