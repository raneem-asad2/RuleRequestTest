import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { SignatureItem } from './signature-item';

export interface RulePayload {
  rule: any;
  signatureGroups: SignatureItem[][];
}

@Injectable({
  providedIn: 'root'
})

export class SignatureService {

  private rulesSubject = new BehaviorSubject<RulePayload[]>([]);
  rules$ = this.rulesSubject.asObservable();

  constructor() {
    const stored = localStorage.getItem('rules');
    if (stored) {
      this.rulesSubject.next(JSON.parse(stored));
    }
  }

  addRule(rule: RulePayload) {
    const rules = this.rulesSubject.getValue();

    const nextNumber = (rules.length + 1)
      .toString();
      

    const ruleWithNumber: RulePayload = {
      ...rule,
      rule: {
        ...rule.rule,
        ruleNumber: nextNumber
      }
    };

    this.saveAllRules([...rules, ruleWithNumber]);
  }

  deleteRule(index: number) {
    const rules = [...this.rulesSubject.getValue()];
    rules.splice(index, 1);

    this.saveAllRules(this.renumberRules(rules));
  }

  getRules(): RulePayload[] {
    return this.rulesSubject.getValue();
  }

   saveAllRules(rules: RulePayload[]) {
    this.rulesSubject.next(this.renumberRules(rules));
    localStorage.setItem('rules', JSON.stringify(rules));
  }

  getNextRuleNumber(): string {
  return (this.rulesSubject.getValue().length + 1)
    .toString();
    // .padStart(2, '0');
}

  updateRule(index: number, updatedRule: RulePayload) {
    const rules = [...this.getRules()];
    rules[index] = updatedRule;
    this.saveAllRules(rules);
  }

    renumberRules(rules: RulePayload[]): RulePayload[] {
  return rules.map((r, i) => ({
    ...r,
    rule: {
      ...r.rule,
      ruleNumber: (i + 1).toString().padStart(2, '0')
    }
  }));
}

}