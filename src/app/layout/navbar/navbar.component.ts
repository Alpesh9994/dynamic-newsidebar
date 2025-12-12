import { Component, Input, Output,EventEmitter } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {

  @Input() isSidebarCollapsed = false;
  @Output() toggleSidebar = new EventEmitter<void>();

  onToggleSidebar(): void {
    this.toggleSidebar.emit();
  }

  get toggleTitle(): string {
    return this.isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar';
  }

  get toggleIcon(): string {
    return this.isSidebarCollapsed ? 'panel-left' : 'panel-left-close';
  }


}
