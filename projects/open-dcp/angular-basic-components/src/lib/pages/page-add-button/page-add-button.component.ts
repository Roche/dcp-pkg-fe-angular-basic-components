import {Component, Input, OnInit} from '@angular/core';
import {MatButton} from "@angular/material/button";
import {RouterLink} from "@angular/router";
import {MatTooltip} from "@angular/material/tooltip";
import {OdcpTranslatePipe} from "../../translate/odcp-translate.pipe";

export interface AddMenuButtonsModel {
  title: string;
  routerLink: string[];
}

/**
 * Component for page menu for create new entities
 * Use [buttonSetup] to setup it
 */
@Component({
  selector: 'odcp-page-add-button',
  standalone: true,
  styleUrls: [],
  imports: [
    OdcpTranslatePipe,
    MatButton,
    RouterLink,
    MatTooltip
  ],
  template: `
    <button mat-flat-button
            class="page-create-menu_button-show-extra"
            color=''
            [matTooltip]="buttonSetup.title | odcpTranslate"
            matTooltipPosition="above"
            [routerLink]="buttonSetup.routerLink">
      +<!--<mat-icon>add</mat-icon>-->
    </button>
  `
})
export class PageAddButtonComponent {
  @Input({required: true}) buttonSetup!: AddMenuButtonsModel;

}
