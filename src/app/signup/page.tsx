import Image from 'next/image';
import Link from 'next/link';
import { SignupForm } from '@/components/auth/signup-form';
import { Logo } from '@/components/logo';
import { placeholderImages } from '@/lib/placeholder-images';

export default function SignupPage() {
  const signupBg = placeholderImages.get('signup-bg');

  return (
    <div className="flex min-h-screen bg-card">
       <div className="flex w-full items-center justify-center p-8 lg:w-1/2">
        <div className="mx-auto flex w-full max-w-sm flex-col justify-center space-y-6">
          <div className="flex flex-col space-y-2 text-center">
            <h1 className="font-headline text-2xl font-semibold tracking-tight">
              Create an account
            </h1>
            <p className="text-sm text-muted-foreground">
              Enter your email below to create your account
            </p>
          </div>
          <SignupForm />
          <p className="px-8 text-center text-sm text-muted-foreground">
            By clicking continue, you agree to our{' '}
            <Link
              href="/terms"
              className="underline underline-offset-4 hover:text-primary"
            >
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link
              href="/privacy"
              className="underline underline-offset-4 hover:text-primary"
            >
              Privacy Policy
            </Link>
            .
          </p>
          <p className="px-8 text-center text-sm text-muted-foreground">
            <Link
              href="/"
              className="underline underline-offset-4 hover:text-primary"
            >
              Already have an account? Sign In
            </Link>
          </p>
        </div>
      </div>
      <div className="relative hidden w-1/2 flex-col justify-between bg-muted/30 p-12 text-foreground lg:flex">
        <Logo />
        <div className="relative z-20 mt-auto">
          <h1 className="font-headline text-4xl font-bold">
            Your knowledge, supercharged.
          </h1>
          <p className="mt-4 text-lg text-foreground/80">
            Build a personal AI that understands your documents, cites its sources, and helps you work faster.
          </p>
        </div>
        <Image
          src={signupBg?.imageUrl || ''}
          alt={signupBg?.description || 'Abstract background'}
          fill
          className="object-cover opacity-20"
          data-ai-hint={signupBg?.imageHint}
        />
      </div>
    </div>
  );
}
