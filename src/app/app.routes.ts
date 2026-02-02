import { Routes } from '@angular/router';
import { RuleListComponent } from './rule-list/rule-list.component';
import { RuleDetailsComponent } from './rule-details/rule-details.component';

export const routes: Routes = [
  { path: '', component: RuleListComponent },
  { path: 'rule-details', component: RuleDetailsComponent },
  // {path: 'rule-details/:index' ,component:RuleDetailsComponent}
  // '' for general paths
  // ** 

  // commande line skip generate test/style files for any component

  //child path with stand alone coponents use loadChild
];

