
import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  private _isCollapsed = true;
  @Output() isCollapsedChange = new EventEmitter<boolean>();

  get isCollapsed(): boolean {
    return this._isCollapsed;
  }

  set isCollapsed(value: boolean) {
    this._isCollapsed = value;
    this.isCollapsedChange.emit(this._isCollapsed);
  }

  toggleCollapse(collapsed: boolean): void {
    this.isCollapsed = collapsed;
  }
}
