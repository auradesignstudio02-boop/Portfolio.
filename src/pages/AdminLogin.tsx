import { useState } from 'react';
import { Lock, Mail, AlertCircle, LogIn, UserPlus } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { pick, signInWithGoogle, useSettings } from '../lib/store';

export function AdminLogin() {
  const { lang } = useSettings();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);

  const t = {
    title: { en: 'Admin sign in', fr: 'Connexion admin', ar: 'تسجيل دخول المدير' }[lang],
    signupTitle: { en: 'Create the owner account', fr: 'Créer le compte propriétaire', ar: 'إنشاء حساب المالك' }[lang],
    email: { en: 'Email', fr: 'Email', ar: 'البريد الإلكتروني' }[lang],
    pass: { en: 'Password', fr: 'Mot de passe', ar: 'كلمة المرور' }[lang],
    btn: { en: 'Sign in', fr: 'Se connecter', ar: 'تسجيل الدخول' }[lang],
    signupBtn: { en: 'Create account', fr: 'Créer le compte', ar: 'إنشاء الحساب' }[lang],
    switchToSignup: { en: 'First time? Create the owner account', fr: 'Première fois ? Créer le compte propriétaire', ar: 'أول مرة؟ أنشئ حساب المالك' }[lang],
    switchToSignin: { en: 'Already have an account? Sign in', fr: 'Déjà un compte ? Se connecter', ar: 'لديك حساب؟ سجل الدخول' }[lang],
    signupHint: {
      en: 'Create this account only once, the first time you set up the store. Keep the password safe: it controls the whole website.',
      fr: 'Créez ce compte une seule fois, lors de la première configuration. Gardez le mot de passe en sécurité : il contrôle tout le site.',
      ar: 'أنشئ هذا الحساب مرة واحدة فقط عند إعداد المتجر أول مرة. احفظ كلمة المرور جيدا: فهي تتحكم في الموقع بالكامل.',
    }[lang],
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setNotice('');
    setBusy(true);
    if (mode === 'signup') {
      const { data, error: err } = await supabase.auth.signUp({ email, password });
      setBusy(false);
      if (err) { setError(err.message); return; }
      if (data.session) {
        window.location.hash = '/admin';
        window.dispatchEvent(new HashChangeEvent('hashchange'));
      } else {
        setNotice(pick({ en: 'Account created. Please sign in.', fr: 'Compte créé. Veuillez vous connecter.', ar: 'تم إنشاء الحساب. يرجى تسجيل الدخول.' }, lang));
        setMode('signin');
      }
      return;
    }
    const { error: err } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (err) setError(err.message === 'Invalid login credentials'
      ? pick({ en: 'Incorrect email or password.', fr: 'Email ou mot de passe incorrect.', ar: 'بريد إلكتروني أو كلمة مرور غير صحيحة.' }, lang)
      : err.message);
  };

  return (
    <main className="admin-login-wrap">
      <form className="admin-login-card" onSubmit={submit}>
        <div className="login-icon"><Lock size={22} /></div>
        <h1>{mode === 'signin' ? t.title : t.signupTitle}</h1>
        {error && <p className="error-msg"><AlertCircle size={16} /> {error}</p>}
        {notice && <p className="success-msg"><AlertCircle size={16} /> {notice}</p>}
        <label>{t.email}
          <div className="input-icon-wrap"><Mail size={16} />
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} dir="ltr" />
          </div>
        </label>
        <label>{t.pass}
          <div className="input-icon-wrap"><Lock size={16} />
            <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} dir="ltr" />
          </div>
        </label>
        <button type="submit" className="btn btn-primary btn-block" disabled={busy}>
          {mode === 'signin' ? <LogIn size={16} /> : <UserPlus size={16} />}
          {busy ? '...' : mode === 'signin' ? t.btn : t.signupBtn}
        </button>
        {mode === 'signup' && <p className="hint">{t.signupHint}</p>}
        <div className="divider-row"><span>أو</span></div>
        <button
          type="button"
          className="btn btn-google btn-block"
          onClick={() => signInWithGoogle().catch((e) => setError(e.message))}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84C6.71 7.3 9.14 5.38 12 5.38z" />
          </svg>
          المتابعة باستخدام حساب Google
        </button>
        <button type="button" className="link-btn" onClick={() => { setMode(mode === 'signin' ? 'signup' : 'signin'); setError(''); }}>
          {mode === 'signin' ? t.switchToSignup : t.switchToSignin}
        </button>
      </form>
    </main>
  );
}
