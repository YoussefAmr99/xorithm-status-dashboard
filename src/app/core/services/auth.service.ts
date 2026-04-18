import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import {
  Auth,
  authState,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  updateProfile,
} from '@angular/fire/auth';
import { map, take } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private auth   = inject(Auth);
  private router = inject(Router);

  /** Observable of the current Firebase user (null when logged out). */
  readonly user$ = authState(this.auth);

  /** Convenience boolean stream for template use. */
  readonly isLoggedIn$ = this.user$.pipe(map(u => !!u));

  /** Register a new user and set their display name. */
  async signUp(email: string, password: string, displayName: string) {
    const cred = await createUserWithEmailAndPassword(this.auth, email, password);
    await updateProfile(cred.user, { displayName });
    return cred;
  }

  /** Sign in with email and password. */
  signIn(email: string, password: string) {
    return signInWithEmailAndPassword(this.auth, email, password);
  }

  /** Sign in via Google OAuth popup. */
  signInWithGoogle() {
    return signInWithPopup(this.auth, new GoogleAuthProvider());
  }

  /** Sign out and redirect to /login. */
  async signOut() {
    await signOut(this.auth);
    this.router.navigate(['/login']);
  }

  /** Snapshot of the current user — useful in guards. */
  getCurrentUser() {
    return this.user$.pipe(take(1));
  }
}
