import { Component, OnInit } from '@angular/core';
import { EXAMPLE_MENU } from './sidebar/sidebar-menu.config';
import { HttpClient } from '@angular/common/http';
import { MenuItem } from './sidebar/menu-item/menu-item.model';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.css']
})
export class LayoutComponent implements OnInit {

  // menuData = EXAMPLE_MENU;

  menuItems: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadMenu();
  }

  loadMenu(parentModuleId: string = "66uuPQfhZlCKLjHGm2CMwA==") {

    this.http.get<any[]>('assets/sidemenu.json').subscribe(res => {

      const filtered = res
        .filter(m =>
          m.moduleType === 1 &&
          m.isShownAsMenu === true
        )
        .sort(this.dynamicSort("moduleIndex"));

      console.log("Filtered menu:", filtered);

      const menuMap = new Map<string, MenuItem>();

      filtered.forEach(m => {
        menuMap.set(m.moduleId, {
          id: m.moduleId,
          label: m.displayName,
          icon: m.icon || null,
          route: m.routerLink ? '/' + m.routerLink : null,
          children: []
        });
      });

      const rootMenu: MenuItem[] = [];

      filtered.forEach(m => {
        const item = menuMap.get(m.moduleId)!;

        if (m.parentModuleId && menuMap.has(m.parentModuleId)) {
          menuMap.get(m.parentModuleId)!.children.push(item);
        }
        else if (m.parentModuleId === parentModuleId) {
          rootMenu.push(item);
        }
      });

      this.menuItems = rootMenu;
      console.log("FINAL MENU TREE:", this.menuItems);
    });
  }

  dynamicSort(property: string) {
    return function(a: any, b: any) {
      return (a[property] > b[property]) ? 1 : -1;
    }
  }
  
  onItemSelected(item) {
    // console.log('clicked', item);
  }


}
