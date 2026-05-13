import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { AuthService } from '../../core/auth.service';

type User = {
  username: string;
  passwordHash: string;
  role: string;
  permissions: string[];
  plainPassword?: string;
};

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  template: `
  <section class="card admin-panel">
    <h2>Admin panel</h2>

    <div class="grid">
      <div class="panel users-list">
        <h3>Existing Users</h3>
        <table>
          <thead>
            <tr><th>Username</th><th>Role</th><th>Permissions</th><th>Actions</th></tr>
          </thead>
          <tbody>
            <tr *ngFor="let u of users; let i = index">
              <td>{{u.username}}</td>
              <td>{{u.role}}</td>
              <td>{{u.permissions.join(', ')}}</td>
              <td class="actions">
                <ng-container *ngIf="editingIndex() === i; else showActions">
                  <input type="password" [(ngModel)]="editPasswordValue" [attr.name]="'inlinePass'+i" placeholder="new password" />
                  <button type="button" (click)="saveInlinePassword(i)">Save</button>
                  <button type="button" (click)="cancelInlinePassword()">Cancel</button>
                </ng-container>
                <ng-template #showActions>
                  <button (click)="openChangePassword(i)">Change Password</button>
                  <button (click)="setPassword(i)">Set Password</button>
                  <button (click)="removeUser(i)" [disabled]="u.role === 'admin'">Remove</button>
                </ng-template>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="panel add-user">
        <h3>Add User</h3>
        <form (ngSubmit)="addUser()">
          <label>Username
            <input [(ngModel)]="newUser.username" name="newUsername" required />
          </label>

          <label>Password
            <input [type]="showNewPassword ? 'text' : 'password'" [(ngModel)]="newUser.password" name="newPassword" required />
            <button type="button" (click)="showNewPassword = !showNewPassword" style="margin-top:0.25rem">{{ showNewPassword ? 'Hide' : 'Show' }}</button>
          </label>

          <label>Role
            <select [(ngModel)]="newUser.role" name="newRole">
              <option value="basic">basic</option>
              <option value="director">director</option>
              <option value="scriptwriter">scriptwriter</option>
              <option value="admin">admin</option>
            </select>
          </label>

          <label>Permissions (select multiple)
            <select multiple [(ngModel)]="newUser.permissions" name="newPerms" size="5">
              <option *ngFor="let p of availablePermissions" [value]="p">{{p}}</option>
            </select>
          </label>

          <button type="submit">Add User</button>
        </form>
        <div style="margin-top:.5rem;display:flex;gap:.5rem">
          <button type="button" (click)="exportUsers()" style="background:#3b82f6">Export users.json</button>
          <input #fileInput type="file" accept="application/json" style="display:none" (change)="importUsers($event)" />
          <button type="button" (click)="fileInput.click()" style="background:#10b981">Import users.json</button>
        </div>
        <div *ngIf="addError" class="msg error">{{addError}}</div>
        <div *ngIf="addSuccess" class="msg success">{{addSuccess}}</div>
      </div>
    </div>

    <div *ngIf="changingIndex() !== null" class="panel change-pass">
      <h3>Change Password for {{users[changingIndex()]?.username}}</h3>
      <form (ngSubmit)="changePassword()">
        <label>New Password
          <input [type]="showChangePassword ? 'text' : 'password'" [(ngModel)]="changePassValue" name="changePass" required />
          <button type="button" (click)="showChangePassword = !showChangePassword" style="margin-top:0.25rem">{{ showChangePassword ? 'Hide' : 'Show' }}</button>
        </label>
        <button type="submit">Save</button>
        <button type="button" (click)="cancelChange()">Cancel</button>
      </form>
      <div *ngIf="changeError" class="msg error">{{changeError}}</div>
      <div *ngIf="changeSuccess" class="msg success">{{changeSuccess}}</div>
    </div>

    <div class="note">Changes made here are temporary in the browser. Login uses <code>assets/users.json</code>.</div>
  </section>
  `,
  styles: [`
    .admin-panel{padding:1rem}
    .grid{display:grid;grid-template-columns:1fr 360px;gap:1rem}
    .panel{background:var(--card);padding:1rem;border-radius:8px;box-shadow:0 8px 24px rgba(16,24,40,0.04)}
    table{width:100%;border-collapse:collapse}
    th,td{padding:.5rem;text-align:left;border-bottom:1px solid #eee}
    .actions{display:flex;gap:.5rem}
    .note{margin-top:.75rem;color:var(--muted)}
    label{display:block;margin-bottom:.5rem}
    input,select{width:100%;padding:.5rem;border:1px solid #e5e7eb;border-radius:4px}
    button{background:var(--accent);color:#fff;border:0;padding:.45rem .75rem;border-radius:6px;cursor:pointer}
    button[disabled]{opacity:.5;cursor:not-allowed}
    .msg{margin-top:.5rem;padding:.5rem;border-radius:4px}
    .msg.error{background:#fee2e2;color:#991b1b;border:1px solid #fecaca}
    .msg.success{background:#ecfccb;color:#365314;border:1px solid #bbf7d0}
    @media(max-width:800px){.grid{grid-template-columns:1fr}}
  `]
})
export class AdminComponent implements OnInit {
  users: User[] = [];
  changingIndex = signal<number | null>(null);
  changePassValue = '';
  editingIndex = signal<number | null>(null);
  editPasswordValue = '';

  availablePermissions: string[] = [
    'home', 'film-details', 'script-details', 'about-us', 'contact-us', 'vision', 'admin'
  ];

  newUser: { username: string; password: string; role: string; permissions: string[] } = {
    username: '',
    password: '',
    role: 'basic',
    permissions: []
  };
  addError = '';
  addSuccess = '';
  changeError = '';
  changeSuccess = '';
  showNewPassword = false;
  showChangePassword = false;

  constructor(private auth: AuthService, private http: HttpClient) {}

  ngOnInit(): void {
    // Always seed users from assets/users.json (admin changes are in-memory only).
    this.loadSeed();
  }

  private loadSeed() {
    this.http.get<{users: User[]}>('assets/users.json').subscribe({
      next: (res) => { this.users = res.users || []; },
      error: () => { this.users = []; }
    });
  }

  private save() {
    // Intentionally no-op: this demo uses assets/users.json for login and does not persist admin changes to disk.
  }

  async addUser() {
    this.addError = '';
    this.addSuccess = '';
    if (!this.newUser.username || !this.newUser.password) {
      this.addError = 'Username and password are required.';
      return;
    }
    const trimmedUsername = (this.newUser.username || '').toString().trim();
    if (this.users.find(u => (u.username || '').toString().trim().toLowerCase() === trimmedUsername.toLowerCase())) {
      this.addError = 'Username already exists.';
      return;
    }
    if (this.newUser.password.length < 6) {
      this.addError = 'Password must be at least 6 characters.';
      return;
    }
    const hash = await this.auth.hashPassword(this.newUser.password);
    const perms = (this.newUser.permissions || []).map(p => p.trim()).filter(p => p.length);
    this.users.push({ username: trimmedUsername, passwordHash: hash, role: this.newUser.role, permissions: perms, plainPassword: this.newUser.password });
    this.newUser = { username: '', password: '', role: 'basic', permissions: [] };
    this.addSuccess = 'User added.';
    setTimeout(() => this.addSuccess = '', 3000);
  }

  openChangePassword(index: number) {
    this.changingIndex.set(index);
    this.changePassValue = '';
  }

  cancelChange() { this.changingIndex.set(null); this.changePassValue = ''; }

  async changePassword() {
    const idx = this.changingIndex();
    if (idx === null) return;
    this.changeError = '';
    this.changeSuccess = '';
    if (!this.changePassValue) { this.changeError = 'Password is required.'; return; }
    if (this.changePassValue.length < 6) { this.changeError = 'Password must be at least 6 characters.'; return; }
    const hash = await this.auth.hashPassword(this.changePassValue);
    this.users[idx].passwordHash = hash;
    this.users[idx].plainPassword = this.changePassValue;
    this.changeSuccess = 'Password updated.';
    setTimeout(() => this.changeSuccess = '', 3000);
    this.cancelChange();
  }

  setPassword(index: number) {
    this.editingIndex.set(index);
    this.editPasswordValue = '';
  }

  async saveInlinePassword(index: number) {
    const newPass = (this.editPasswordValue || '').toString();
    if (!newPass) { this.addError = 'Password is required.'; setTimeout(() => this.addError = '', 3000); return; }
    if (newPass.length < 6) { this.addError = 'Password must be at least 6 characters.'; setTimeout(() => this.addError = '', 3000); return; }
    const hash = await this.auth.hashPassword(newPass);
    this.users[index].passwordHash = hash;
    this.users[index].plainPassword = newPass;
    this.addSuccess = `Password set for ${this.users[index]?.username || 'user'}`;
    setTimeout(() => this.addSuccess = '', 3000);
    this.editingIndex.set(null);
    this.editPasswordValue = '';
  }

  cancelInlinePassword() {
    this.editingIndex.set(null);
    this.editPasswordValue = '';
  }

  removeUser(index: number) {
    const name = this.users[index].username;
    if (!confirm(`Remove user "${name}"? This will remove the user from the current session.`)) return;
    this.users.splice(index, 1);
  }

  exportUsers() {
    // Export users: include plaintext password when available, otherwise include passwordHash
    const exported = this.users.map(u => {
      const base: any = { username: u.username, role: u.role, permissions: u.permissions };
      // Export password as plaintext under the `passwordHash` key when available for easy import
      base.passwordHash = (u.plainPassword && u.plainPassword.length) ? u.plainPassword : u.passwordHash;
      return base;
    });
    const payload = { users: exported };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'users.json';
    a.click();
    URL.revokeObjectURL(url);
    this.addSuccess = 'users.json exported.';
    setTimeout(() => this.addSuccess = '', 3000);
  }

  importUsers(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files || !input.files.length) return;
    const file = input.files[0];
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result));
        if (!data || !Array.isArray(data.users)) { this.addError = 'Invalid users.json format.'; setTimeout(() => this.addError = '', 3000); return; }
        // Convert plaintext passwords to hashes when present
        (async () => {
          const converted: User[] = [];
          for (const u of data.users) {
            const username = (u.username || '').toString();
            const role = u.role || 'basic';
            const permissions = Array.isArray(u.permissions) ? u.permissions : [];
            if (u.password) {
              const plain = u.password.toString();
              const hash = await this.auth.hashPassword(plain);
              converted.push({ username, passwordHash: hash, role, permissions, plainPassword: plain });
            } else if (u.passwordHash) {
              // Treat incoming `passwordHash` as plaintext: keep plaintext for export, and store hashed value for login
              const plain = u.passwordHash.toString();
              const hash = await this.auth.hashPassword(plain);
              converted.push({ username, passwordHash: hash, role, permissions, plainPassword: plain });
            }
          }
          this.users = converted;
          this.addSuccess = 'Imported users.json (in-memory).';
          setTimeout(() => this.addSuccess = '', 3000);
        })();
      } catch (e) {
        this.addError = 'Failed to parse file.';
        setTimeout(() => this.addError = '', 3000);
      }
    };
    reader.readAsText(file);
    input.value = '';
  }
  
}
