import { Component, ElementRef, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { MenuItem } from './menu-item.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-menu-item',
  templateUrl: './menu-item.component.html',
  styleUrls: ['./menu-item.component.css']
})
export class MenuItemComponent implements OnInit, OnChanges {

  @Input() item!: MenuItem;
  @Input() level!: number;
  @Input() parentId!: string;
  @Input() isSidebarExpanded: boolean = true;
  @Input() isSidebarCollapsed: boolean = false;

  isOpen: { [key: string]: boolean } = {};

  constructor
    (
      private el: ElementRef,
      private router: Router
    ) { }

  ngOnInit(): void {
    if (this.isSidebarExpanded && this.isParent && this.isAnyChildActive(this.item)) {
      this.isOpen[this.accordionId] = true;

      // auto expand collapse
      setTimeout(() => {
        const el = this.el.nativeElement.querySelector('#' + this.accordionId);
        if (el) el.classList.add('show');
      });
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['isSidebarExpanded'] && !this.isSidebarExpanded) {
      this.closeAllMenus();
    }
  }

  isAnyChildActive(item: MenuItem): boolean {
    if (!item.children) return false;

    return item.children.some(child => {
      if (child.route && this.router.url.includes(child.route)) return true;
      return this.isAnyChildActive(child);
    });
  }

  get isParent(): boolean {
    return this.item.children && this.item.children.length > 0;
  }

  private closeAllMenus(): void {
    Object.keys(this.isOpen).forEach(key => this.isOpen[key] = false);
    const collapseEls = this.el.nativeElement.querySelectorAll('.collapse.show');
    collapseEls.forEach((el: HTMLElement) => el.classList.remove('show'));
  }

  getIconPath(icon: string | null | undefined): string {
    if (!icon) return 'assets/icons/default.svg';
    if (icon.endsWith('.svg')) return `assets/icons/${icon}`;
    return `assets/icons/${icon}.svg`;
  }

  cleanId(id: string): string {
    return id.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
  }

  get nextAccordionId(): string {
    return `accordion-${this.cleanId(this.item.id)}`;
  }

  get accordionId(): string {
    return 'acc_' + this.cleanId(this.item.id);
  }

  toggleMenu(id: string) {
    this.isOpen[id] = !this.isOpen[id];
  }
}