import { CdkDragDrop, DragDropModule, moveItemInArray } from '@angular/cdk/drag-drop';
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { SigFormComponent } from '../sig-form/sig-form.component';
import { SignatureCardComponent } from '../sig-card/sig-card.component';
import { RulePageMode } from '../../../shared/enums/rule-page-mode.enum';
import { SignatureItem } from '../../../shared/signature-item';

@Component({
  selector: 'app-signature-section',
  standalone: true,
  imports: [
    CommonModule,
    DragDropModule,
    SigFormComponent,
    SignatureCardComponent
  ],
  templateUrl: './sig-logic.component.html'
})
export class SignatureSectionComponent {

  @Input() mode!: RulePageMode;
  @Input() signatures: SignatureItem[] = [];
  @Output() signaturesChange = new EventEmitter<SignatureItem[]>();

  RulePageMode = RulePageMode;
  showModal = false;
  parallelSignature = false;
  editingItem: SignatureItem | null = null;


  get signatureGroups(): SignatureItem[][] {
    const map = new Map<string, SignatureItem[]>();

    this.signatures.forEach(sig => {
      map.set(sig.signatureNumber, [
        ...(map.get(sig.signatureNumber) ?? []),
        sig
      ]);
    });

    return Array.from(map.values());
  }

  get signatureNumbers(): string[] {
    return [...new Set(this.signatures.map(s => s.signatureNumber))];
  }



 addSignature(event: { item: SignatureItem; keepOpen: boolean }) {

  if (this.editingItem) {
    this.updateSignature(event.item);
    this.resetEditState();
    return;
  }

  this.signaturesChange.emit([...this.signatures, event.item]);

  if (!event.keepOpen) {
    this.showModal = false; 
  }
}


  deleteSignature(item: SignatureItem): void {
    this.signaturesChange.emit(
      this.signatures.filter(s => s !== item)
    );
  }

  dropSignature(event: CdkDragDrop<SignatureItem[][]>): void {
  if (this.mode === RulePageMode.VIEW) return;

  const groups = [...event.container.data];

  moveItemInArray(groups, event.previousIndex, event.currentIndex);

  const flattened: SignatureItem[] = [];

  groups.forEach((group, index) => {
    const num = (index + 1).toString().padStart(2, '0');

    group.forEach(sig => {
      flattened.push({
        ...sig,
        signatureNumber: num
      });
    });
  });

  this.signaturesChange.emit(flattened);
}


  onEditSignature(item: SignatureItem): void {
    this.editingItem = item;
    this.showModal = true;
  }

  resetEditState(): void {
    this.editingItem = null;
    this.parallelSignature = false;
    this.showModal = false;
  }
  
updateSignature(updated: SignatureItem): void {
  if (!this.editingItem) return;

  const updatedList = this.signatures.map(sig =>
    sig === this.editingItem ? updated : sig
  );

  this.signaturesChange.emit(updatedList);
}

}


