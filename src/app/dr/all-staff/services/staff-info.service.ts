import { Injectable } from '@angular/core';
import { IdentityStoreService } from 'src/app/auth/services/identity-store.service';

@Injectable({
  providedIn: 'root'
})
export class StaffInfoService {

  constructor(
    private identityStore: IdentityStoreService
  ) { }

  getStaffRoles(): string[] {
    return this.identityStore.getUserRoles();
  }
}
