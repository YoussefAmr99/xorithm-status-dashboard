import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  private auth   = inject(AuthService);
  private router = inject(Router);
  private fb     = inject(FormBuilder);

  loading  = signal(false);
  errorMsg = signal('');

  form = this.fb.group({
    email:    ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
  });

  async submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading.set(true);
    this.errorMsg.set('');
    try {
      const { email, password } = this.form.value;
      await this.auth.signIn(email!, password!);
      this.router.navigate(['/dashboard']);
    } catch (e: any) {
      this.errorMsg.set(this.mapError(e.code));
    } finally {
      this.loading.set(false);
    }
  }

  async googleSignIn() {
    this.loading.set(true);
    this.errorMsg.set('');
    try {
      await this.auth.signInWithGoogle();
      this.router.navigate(['/dashboard']);
    } catch {
      this.errorMsg.set('Google sign-in failed. Please try again.');
    } finally {
      this.loading.set(false);
    }
  }

  private mapError(code: string): string {
    const errors: Record<string, string> = {
      'auth/invalid-credential': 'Invalid email or password.',
      'auth/user-not-found':     'No account found with this email.',
      'auth/wrong-password':     'Incorrect password.',
      'auth/too-many-requests':  'Too many attempts. Please try later.',
    };
    return errors[code] ?? 'An error occurred. Please try again.';
  }
}
