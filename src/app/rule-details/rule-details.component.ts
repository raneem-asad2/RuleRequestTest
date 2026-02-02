import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { SignatureItem } from '../shared/signature-item';
import { RulePayload, SignatureService } from '../shared/signature.service';
import { RulePageMode } from '../shared/enums/rule-page-mode.enum';
import { SignatureSectionComponent } from './signature/sig-logic/sig-logic.component';

@Component({
  selector: 'app-rule-details',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    SignatureSectionComponent,
    RouterLink,
    DragDropModule
  ],
  templateUrl: './rule-details.component.html'
})

export class RuleDetailsComponent implements OnInit {

  approvalForm!: FormGroup;
  
  adminUnits = ['Admin Unit 1', 'Admin Unit 2', 'Admin Unit 3'];
  grades = ['Senior', 'Manager', 'CEO'];
  employeeTypes = ['Full Time', 'Part Time', 'Contract'];
  basedOnOptions = ['Grade', 'Role', 'Position'];
  positions = ['Position 1', 'Position 2', 'Position 3'];
  roles = ['Role Admin', 'Role Manager', 'Role User'];
  vacationTypes = ['Annual', 'Sick', 'Emergency'];


  mode: RulePageMode = RulePageMode.CREATE;
  RulePageMode = RulePageMode;
  signatures: SignatureItem[] = [];
  editIndex: number | null = null;

  constructor(
    private fb: FormBuilder,
    private signatureService: SignatureService,
    private router: Router, 
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.buildForm();
    this.loadFromRoute();
  }

  private buildForm(): void {
    this.approvalForm = this.fb.group({
      ruleNumber: [''],
      adminUnit: [''],
      position: [''],
      grade: [''],
      role: [''],
      employeeType: [''],
      vacationType: [''],
      basedOn: [''],
      withPrepayment: [false]
    });
  }

  private loadFromRoute(): void {
  const nav = history.state;
  const modeParam = this.route.snapshot.queryParamMap.get('mode');

  this.mode = (modeParam as RulePageMode) ?? RulePageMode.CREATE;

  if (nav?.rule) {
    this.approvalForm.patchValue(nav.rule.rule);
    this.signatures = nav.rule.signatureGroups?.flat() ?? [];
  }

  if (this.mode === RulePageMode.VIEW) {
    this.approvalForm.disable();
  }

  if (this.mode === RulePageMode.EDIT) {
    this.editIndex = nav.index ?? null;
  }
}


  onSave(): void {
    if (this.mode === RulePageMode.VIEW) return;

    const payload: RulePayload = {
      rule: {
        ...this.approvalForm.getRawValue(),
        ruleNumber:
          this.mode === RulePageMode.EDIT
            ? this.approvalForm.get('ruleNumber')?.value
            : this.signatureService.getNextRuleNumber()
      },
      signatureGroups: this.groupSignatures()
    };

    this.mode === RulePageMode.EDIT && this.editIndex !== null
      ? this.signatureService.updateRule(this.editIndex, payload)
      : this.signatureService.addRule(payload);

    this.approvalForm.reset();
    this.signatures = [];
    this.router.navigate(['/']);
  }


  private groupSignatures(): SignatureItem[][] {
    const map = new Map<string, SignatureItem[]>();

    this.signatures.forEach(sig => {
      map.set(sig.signatureNumber, [
        ...(map.get(sig.signatureNumber) ?? []),
        sig
      ]);
    });

    return Array.from(map.values());
  }

  get nextRuleNumber(): string {
  return this.signatureService.getNextRuleNumber();
}



}
