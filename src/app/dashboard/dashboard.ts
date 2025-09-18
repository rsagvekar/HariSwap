import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,            // mark this as standalone
  imports: [],                  // import other standalone components/modules here if needed
  templateUrl: './dashboard.html', // correct file name
  styleUrls: ['./dashboard.scss']  // correct property name and file name
})
export class DashboardComponent {  // class name should be PascalCase + "Component"
}
