import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RulePayload } from '../../shared/signature.service';

@Component({
  selector: 'app-rule-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './rule-card.component.html',
  styleUrls: ['./rule-card.component.css']
})
export class RuleCardComponent {

  @Input() ruleData!: RulePayload;
  @Input() ruleIndex!: number;

  @Output() viewRule = new EventEmitter<void>();
  @Output() editRule = new EventEmitter<void>();
  @Output() deleteRule = new EventEmitter<void>();

  onView(): void {
    this.viewRule.emit();
  }

  onEdit(): void {
    this.editRule.emit();
  }

  onDelete(): void {
    this.deleteRule.emit();
  }

  getFilledData(data: any): { key: string; value: any }[] {
    return Object.entries(data)
      .filter(([key, value]) => value && key !== 'ruleNumber')
      .map(([key, value]) => ({ key, value }));
  }

  isApplyToAll(rule: any): boolean {
    const scopedFields = [
      'adminUnit',
      'position',
      'grade',
      'role',
      'employeeType',
      'vacationType',
      'basedOn'
    ];

    return scopedFields.every(f => !rule[f]) && !rule.withPrepayment;
  }
}
