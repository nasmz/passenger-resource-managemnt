import { Component, OnInit } from '@angular/core';
import { MembershipService } from '../../../services/membership.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-membership-list',
  imports: [CommonModule],
  templateUrl: './membership-list.component.html',
  styleUrl: './membership-list.component.css',
})
export class MembershipListComponent implements OnInit {
   memberships: any[] = [];

  constructor(private readonly membershipSvc: MembershipService) {}

  ngOnInit(): void {
    this.loadMemberships();
  }

  loadMemberships() {
    this.membershipSvc.getMembershipList().subscribe({
      next: (res) => {
        this.memberships = res;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  delete(id: string) {
    if(confirm('Delete this membership?')) {
      this.membershipSvc.removeMembership(id).subscribe(() => {
        this.loadMemberships();
      });
    }
  }
}
