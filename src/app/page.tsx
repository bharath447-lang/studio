import Image from 'next/image';
import Link from 'next/link';
import { LoginForm } from '@/components/auth/login-form';
import { Logo } from '@/components/logo';
import { placeholderImages } from '@/lib/placeholder-images';

export default function LoginPage() {
  const loginBg = placeholderImages.get('login-bg');

  return (
    <div className="flex min-h-screen bg-card">
      <div className="relative hidden w-1/2 flex-col justify-between bg-muted/30 p-12 text-foreground lg:flex">
        <Logo />
        <div className="relative z-20 mt-auto">
          <h1 className="font-headline text-4xl font-bold">
            Unlock the knowledge within your documents.
          </h1>
          <p className="mt-4 text-lg text-foreground/80">
            SourceMind is your personal AI assistant, grounded in your own
            content library for verifiable, accurate answers.
          </p>
        </div>
        <Image
          src={loginBg?.imageUrl || ''}
          alt={loginBg?.description || 'Abstract background'}
          fill
          className="object-cover opacity-20"
          data-ai-hint={loginBg?.imageHint}
        />
      </div>
      <div className="flex w-full items-center justify-center p-8 lg:w-1/2">
        <div className="mx-auto flex w-full max-w-sm flex-col justify-center space-y-6">
          <div className="flex flex-col space-y-2 text-center">
            <h1 className="font-headline text-2xl font-semibold tracking-tight">
              Welcome Back
            </h1>
            <p className="text-sm text-muted-foreground">
              Enter your credentials to access your account
            </p>
          </div>
          <LoginForm />
          <p className="px-8 text-center text-sm text-muted-foreground">
            <Link
              href="/signup"
              className="underline underline-offset-4 hover:text-primary"
            >
              Don't have an account? Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
