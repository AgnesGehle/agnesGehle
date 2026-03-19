import { inject, Injectable } from '@angular/core';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';

@Injectable({
  providedIn: 'root',
})
export class Init {
  readonly iconRegsitry = inject(MatIconRegistry);
  readonly domSanitizer = inject(DomSanitizer);

  registerIcons() {
    this.iconRegsitry.addSvgIcon('list-bullet', this.domSanitizer.bypassSecurityTrustResourceUrl('icons/list-icon.svg'));
    this.iconRegsitry.addSvgIcon('icon-agnes', this.domSanitizer.bypassSecurityTrustResourceUrl('icons/icon-agnes.svg'));
    this.iconRegsitry.addSvgIcon('icon-top', this.domSanitizer.bypassSecurityTrustResourceUrl('icons/icon-top.svg'));
  }
}
