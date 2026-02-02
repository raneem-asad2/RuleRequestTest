import { Component, Output, EventEmitter, OnInit, output, Input, input } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { SignatureItem } from '../../../shared/signature-item';
import { CommonModule } from '@angular/common';
import { SignatureByType } from '../../../shared/enums/signature-by-type.enum';
import { RulePageMode } from '../../../shared/enums/rule-page-mode.enum';

@Component({
  selector: 'app-sig-form',
  standalone:true,
  imports: [ReactiveFormsModule ,CommonModule],
  templateUrl: './sig-form.component.html'
})
export class SigFormComponent implements OnInit {

  @Input() editingItem: SignatureItem | null = null;

  @Output() addToList = new EventEmitter<{
  item: SignatureItem;
  keepOpen: boolean;
}>();

  @Output() close = new EventEmitter<void>();
  @Input() isModal = false;

  @Input() parallelSignature = false;
  @Output() parallelSignatureChange = new EventEmitter<boolean>();
  @Input() existingSignatureNumbers: string[] = [];
  @Input() mode!: RulePageMode;

  
  @Input() form!: FormGroup;
  RulePageMode = RulePageMode;


  signatureForm!: FormGroup;

  properties = ['Property A', 'Property B', 'Property C'];
  positions = ['Position 1', 'Position 2', 'Position 3'];
  states = ['State X', 'State Y', 'State Z'];
  roles = ['Role Admin', 'Role Manager', 'Role User'];
  adminUnits = ['Admin Unit 1', 'Admin Unit 2', 'Admin Unit 3'];
  grades = ['Grade 1', 'Grade 2', 'Grade 3'];

  SignatureByType = SignatureByType;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.signatureForm = this.fb.group({
      signatureNumber: [this.isModal ?'02':'01'],
      byType: [SignatureByType.DESIGNATION],
      property: [''],
      position: [''],
      state: [''],
      numRecursiveLevels: [''],
      startRecursiveLevel: [''],
      role: [''],
      adminUnit: [''],
      grade: ['']
    });
     if (this.editingItem) {
    this.signatureForm.patchValue({
      signatureNumber: this.editingItem.signatureNumber,
      byType: this.editingItem.byType,
      ...this.editingItem.data
    });
  }

  if (this.mode === RulePageMode.VIEW) {
    this.signatureForm.disable();
  }
 }

  onCancel() {
    this.close.emit();
  }

   onParallelToggle(event: Event) {
  const checked = (event.target as HTMLInputElement).checked;

  this.parallelSignatureChange.emit(checked);

  if (checked && this.existingSignatureNumbers.length) {
    this.signatureForm.patchValue({
      signatureNumber: this.existingSignatureNumbers[0]
    });
  }
}


  get byType() {
    return this.signatureForm.get('byType')?.value;
  }

  onAddToList() {
  if (this.mode === RulePageMode.VIEW) return;

  const v = this.signatureForm.getRawValue();

  this.addToList.emit({
    item: {
      signatureNumber: v.signatureNumber,
      byType: v.byType,
      data: this.buildData(v)
    },
    keepOpen: false
  });
}


      private buildData(formValue: any) {
    switch (formValue.byType) {
      case SignatureByType.DESIGNATION:
        return {
          property: formValue.property,
          position: formValue.position,
          state: formValue.state,
          numRecursiveLevels: formValue.numRecursiveLevels,
          startRecursiveLevel: formValue.startRecursiveLevel
        };
      case SignatureByType.ROLE:
        return {
          property: formValue.property,
          role: formValue.role
        };
      case SignatureByType.ORGANIZATION:
        return {
          adminUnit: formValue.adminUnit,
          property: formValue.property,
          position: formValue.position,
          grade: formValue.grade
        };
      default:
        return {};
    }
  }

  get isEditMode(): boolean {
  return !!this.editingItem;
}

onAddAndNew() {
  if (this.mode === RulePageMode.VIEW) return;

  const v = this.signatureForm.getRawValue();

  this.addToList.emit({
    item: {
      signatureNumber: v.signatureNumber,
      byType: v.byType,
      data: this.buildData(v)
    },
    keepOpen: true
  });

  this.signatureForm.reset({
    signatureNumber: this.parallelSignature
      ? v.signatureNumber
      : this.getNextSignatureNumber(),
    byType: v.byType
  });
}

private getNextSignatureNumber(): string {
  return (Number(this.signatureForm.value.signatureNumber) + 1).toString();
}



}