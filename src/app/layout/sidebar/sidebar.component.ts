import { Component, HostListener, Input} from '@angular/core';
import { MenuItem } from './menu-item/menu-item.model';

declare var $: any;


@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {

  @Input() menuData: MenuItem[] = [];

  isCollapsed: boolean = true;      // Default collapsed
  isHovered: boolean = false;
  isToggled = false;     // Track hover for temporary expand


  ngAfterViewInit(): void {
    $('#sidebarAccordion').on('show.bs.collapse', (e) => {
      const openingElement = e.target;
      $('#sidebarAccordion .collapse.show').each(function() {
        if (this !== openingElement && !$.contains(this, openingElement)) {
          $(this).find('.collapse.show').collapse('hide');
        }
      });
    });

    // This now handles ALL levels - when any menu closes, close its children
    $('#sidebarAccordion').on('hide.bs.collapse', (e) => {
      $(e.target).find('.collapse.show').collapse('hide');
    });
  }

  toggleSidebar() {
    this.isCollapsed = !this.isCollapsed;
    this.isToggled = !this.isCollapsed;
    this.isHovered = false;
  }

  // Hover handlers
  @HostListener('mouseenter')
  onMouseEnter() {
    if (this.isCollapsed && !this.isToggled) {
      this.isHovered = true;
    }
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    if (this.isCollapsed && !this.isToggled) {
      this.isHovered = false;
    }
  }

  get sidebarExpanded(): boolean {
    return !this.isCollapsed || (this.isHovered && !this.isToggled);
  }


}
