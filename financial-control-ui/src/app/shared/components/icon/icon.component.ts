import { Component, Input, OnInit } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { ICONS } from '../../icon.registry';

@Component({
  selector: 'app-icon',
  templateUrl: './icon.component.html',
  styleUrls: ['./icon.component.scss']
})
export class IconComponent implements OnInit {

  @Input() name!: string;
  @Input() class: string = '';

  iconHtml!: SafeHtml;

  constructor(private sanitizer: DomSanitizer) { }

  ngOnInit(): void {
    const iconSvg = ICONS[this.name];
    if (iconSvg) {
      this.iconHtml = this.sanitizer.bypassSecurityTrustHtml(iconSvg);
    }
  }
}
