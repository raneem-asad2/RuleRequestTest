import { Component, EventEmitter, Input, Output, output } from '@angular/core';
import { SignatureItem } from '../../../shared/signature-item';
import { CommonModule } from '@angular/common';
import { RouterLink } from "@angular/router";
import { DragDropModule } from '@angular/cdk/drag-drop';

@Component({
  selector: 'app-sig-card',
  standalone:true,
  imports: [CommonModule,
    DragDropModule
  ],
  templateUrl: './sig-card.component.html',
})

export class SignatureCardComponent {

  @Input() items: SignatureItem[]=[];
  @Input() index!: number;
  @Input() isViewMode = false;
  @Output() editSignature = new EventEmitter<SignatureItem>();

  @Output() deleteSignature = new EventEmitter<SignatureItem>();
  

  getFilledData(data: any): [string, any][] {
    return Object.entries(data).filter(([key, value]) => value);
  }
  onDelete(item: SignatureItem): void {
    this.deleteSignature.emit(item);
  }

  onEdit(item: SignatureItem): void {
  this.editSignature.emit(item);
 }

 
}
