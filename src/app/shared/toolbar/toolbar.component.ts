import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Router } from '@angular/router';

import {
  DxToolbarModule,
  DxButtonModule,
  DxTextBoxModule,
  DxTemplateModule
} from 'devextreme-angular';

@Component({
  selector: 'app-toolbar',
  standalone: true,
  imports: [
    CommonModule,
    DxToolbarModule,
    DxButtonModule,
    DxTextBoxModule,
    DxTemplateModule
  ],
  templateUrl: './toolbar.component.html'
})


export class ToolbarComponent {

  constructor(private router: Router) {}

  @Output() viewModeChange = new EventEmitter<'grid' | 'list'>();
  @Output() searchChange = new EventEmitter<string>();
  @Input() mode: ToolbarMode = 'list';



  viewMode: 'grid' | 'list' = 'grid';

  setView(mode: 'grid' | 'list') {
      this.viewMode = mode;
      this.viewModeChange.emit(mode);
    }


  searchOptions = {
  placeholder: 'Search...',
  width: 160,
  height: 32,
  mode: 'search',
  stylingMode: 'outlined',
  elementAttr: {
    style: 'margin-left: 20px; border-radius:10px; '
  },
  onInput: (e: any) => {
    this.searchChange.emit(e.event.target.value);
  }
};

  gridButtonOptions = {
    text: '▦',
    type: 'default',
    stylingMode: 'outlined',
    onClick: () => this.setView('grid')
  };

  listButtonOptions = {
    text: '☰',
    type: 'default',
    stylingMode: 'outlined',
    elementAttr: { class: 'text-orange' },
    onClick: () => this.setView('list')
  };

  addButtonOptions = {
    text: 'Add',
    type: 'default',
    onClick: () => this.router.navigate(['/rule-details'])
  };

  moreButtonOptions = {
    text: 'More',
    stylingMode: 'outlined'
  };


  cancelButtonOptions = {
  text: 'Cancel',
  stylingMode: 'outlined',
  onClick: () => this.router.navigate(['/rules'])
};

saveButtonOptions = {
  text: 'Save',
  onClick: () => console.log('Save clicked')
};

}
export type ToolbarMode = 'list' | 'details'; //temp
