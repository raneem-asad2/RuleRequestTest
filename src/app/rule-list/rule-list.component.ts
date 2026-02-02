import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { RuleCardComponent } from './rule-card/rule-card.component';
import { RulePayload, SignatureService } from '../shared/signature.service';
import { CommonModule } from '@angular/common';
import { CdkDragDrop, DragDropModule, moveItemInArray } from '@angular/cdk/drag-drop';
import { RulePageMode } from '../shared/enums/rule-page-mode.enum';
import { ToolbarComponent } from '../shared/toolbar/toolbar.component';

@Component({
  selector: 'app-rule-list',
  standalone: true,
  imports: [
    ToolbarComponent,
    RouterModule,
    RuleCardComponent,
    CommonModule,
    DragDropModule,
    
  ],
  templateUrl: './rule-list.component.html',
})
export class RuleListComponent implements OnInit {

  savedRules: RulePayload[] = [];
  allRules: RulePayload[] = [];
  filteredRules: RulePayload[] = [];
  searchTerm = '';
  selectedRequestType = '';
  rules: any;


  constructor(private signatureService: SignatureService,
  private router:Router
  ) {}

  ngOnInit(): void {
    this.signatureService.rules$.subscribe(rules => {
      this.savedRules = rules;
      this.allRules = rules;
       this.applyFilters();
    });
    this.savedRules = this.signatureService.getRules();
  }

  get hasRules(): boolean {
    return this.savedRules.length > 0;
  }

  onDeleteRule(index: number) {
  if (!confirm('Are you sure you want to delete this rule?')) return;

  // this.savedRules.splice(index, 1);
  // this.renumberRules();
  // this.signatureService.saveAllRules(this.savedRules);

  this.signatureService.deleteRule(index);
}
 onSearchChange(term: string): void {
    this.searchTerm = term;
    this.applyFilters();
  }
dropRule(event: CdkDragDrop<RulePayload[]>) {
    moveItemInArray(
      this.savedRules,
      event.previousIndex,
      event.currentIndex
    );
    this.signatureService.saveAllRules(this.savedRules);
  }

 onViewRule(index: number): void {
  this.router.navigate(['/rule-details'], {
    queryParams: { mode: RulePageMode.VIEW },
    state: {
      rule: this.savedRules[index]
    }
  });
}

onEditRule(index: number): void {
  this.router.navigate(['/rule-details'], {
    queryParams: { mode: RulePageMode.EDIT },
    state: {
      rule: this.savedRules[index],
      index
    }
  });
}

 applyFilters(): void {
  let result = [...this.allRules];

  if (this.selectedRequestType) {
    result = result.filter(r =>
      r.rule?.requestType === this.selectedRequestType
    );
  }

  if (this.searchTerm.trim()) {
    const term = this.searchTerm.toLowerCase();
    result = result.filter(r =>
      JSON.stringify(r.rule).toLowerCase().includes(term)
    );
  }

  this.filteredRules = result;
}
onReorder(e: any) {
  const item = this.rules.splice(e.fromIndex, 1)[0];
  this.rules.splice(e.toIndex, 0, item);
}
  onView(rule: RulePayload) {
    console.log('View', rule);
  }

  onEdit(rule: RulePayload) {
    console.log('Edit', rule);
  }

  onDelete(rule: RulePayload) {
    console.log('Delete', rule);
  }

}