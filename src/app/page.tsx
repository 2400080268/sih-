
import { LoginForm } from '@/components/login-form';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';

const AppleIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M17.6,12.16c0,1.25-0.5,2.37-1.42,3.32c-0.95,1-2.22,1.52-3.8,1.52c-1.32,0-2.43-0.4-3.32-1.22c-1-0.85-1.55-2-1.65-3.45H12v0 c1.4,0,2.6-0.5,3.6-1.5c1-1,1.5-2.2,1.5-3.6c0-1.4-0.5-2.6-1.5-3.6s-2.2-1.5-3.6-1.5c-1.38,0-2.58,0.5-3.58,1.5 c-0.97,0.95-1.48,2.15-1.5,3.6H1.5C1.5,8.11,2.8,5.73,5.1,4.13S10.15,2,12.55,2c2.4,0,4.4,0.8,6,2.4s2.4,3.6,2.4,6 C20.95,11.16,19.6,12.16,17.6,12.16z M11.75,0.11c-0.23,0.28-0.34,0.6-0.34,0.95c0,0.35,0.12,0.66,0.38,0.95 c0.23,0.26,0.53,0.4,0.88,0.4s0.65-0.13,0.88-0.4c0.26-0.28,0.38-0.6,0.38-0.95c0-0.35-0.12-0.66-0.38-0.95 c-0.23-0.26-0.53-0.4-0.88-0.4S11.98, -0.15, 11.75, 0.11z" />
  </svg>
)

const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M16.4,9.45h-2.1v-1.4c0-0.55,0.2-0.83,0.88-0.83h1.22V5h-2.1c-2.3,0-3.3,1-3.3,3v1.45H9v2.8h2.08V22h3.52V12.25h2.32 L16.4,9.45z" />
  </svg>
)

const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12.24,10.28h9.96c0.14,0.64,0.22,1.3,0.22,2.02c0,6.2-4.14,10.6-10.18,10.6C5.54,22.9,1.1,18.46,1.1,12.5 C1.1,6.54,5.54,2.1,11.5,2.1c3.28,0,5.74,1.26,7.58,3l-2.34,2.26c-0.94-0.9-2.22-1.64-4.24-1.64c-3.78,0-6.84,3.1-6.84,6.88 c0,3.78,3.06,6.88,6.84,6.88c4.34,0,6.1-2.92,6.34-4.54H12.24V10.28z" />
  </svg>
)


export default function LoginPage() {
  return (
    <main className="flex min-h-screen w-full font-body">
      {/* Left Column */}
      <div className="w-full md:w-[45%] bg-white flex flex-col justify-center items-center p-8 md:p-16">
        <div className="w-full max-w-sm">
          <div className="mb-8">
            <h1 className="font-headline text-4xl md:text-5xl font-extrabold tracking-tight text-black">
              Welcome back!
            </h1>
            <p className="mt-2 text-base text-gray-500">
              Simplify your workflow and boost your productivity. Get started for free.
            </p>
          </div>
          <LoginForm />
          <div className="mt-6 text-center text-sm text-gray-600">
            Not a member?{' '}
            <a href="/register" className="font-bold text-black hover:underline">
              Register now
            </a>
          </div>
        </div>
      </div>

      {/* Right Column */}
      <div className="hidden md:flex w-[55%] bg-[#F9FAF8] flex-col justify-center items-center p-12 relative overflow-hidden">
        <div className="w-full max-w-lg relative">
            <Image
                src="https://picsum.photos/seed/meditate-person/800/600"
                alt="Illustration of a person meditating peacefully"
                width={800}
                height={600}
                className="w-full h-auto"
                data-ai-hint="line art person meditating"
            />
            {/* Floating UI Elements */}
             <Image
                src="https://picsum.photos/seed/avatar1/100/100"
                alt="Avatar 1"
                width={60}
                height={60}
                className="rounded-full absolute top-[15%] left-[5%] shadow-lg"
                data-ai-hint="person avatar"
            />
             <Image
                src="https://picsum.photos/seed/avatar2/100/100"
                alt="Avatar 2"
                width={60}
                height={60}
                className="rounded-full absolute top-[30%] right-[8%]"
                data-ai-hint="person avatar"
            />
             <Card className="absolute bottom-[25%] left-[2%] bg-white/80 backdrop-blur-sm p-4 rounded-2xl shadow-lg w-48">
                 <div className="flex justify-between items-start">
                    <div>
                        <p className="font-bold text-sm">Canva Design</p>
                        <p className="text-xs text-gray-500">10 Task</p>
                    </div>
                    <div className="relative w-10 h-10">
                        <svg className="w-full h-full" viewBox="0 0 36 36">
                            <path
                            d="M18 2.0845
                                a 15.9155 15.9155 0 0 1 0 31.831
                                a 15.9155 15.9155 0 0 1 0 -31.831"
                            fill="none"
                            stroke="#e6e6e6"
                            strokeWidth="3"
                            />
                            <path
                            d="M18 2.0845
                                a 15.9155 15.9155 0 0 1 0 31.831"
                            fill="none"
                            stroke="#4ade80"
                            strokeWidth="3"
                            strokeDasharray="84, 100"
                            strokeLinecap="round"
                            />
                        </svg>
                        <span className="absolute inset-0 flex items-center justify-center text-xs font-bold">84%</span>
                    </div>
                 </div>
                <Badge variant="secondary" className="mt-3 rounded-full">Design</Badge>
             </Card>
        </div>

        <div className="text-center mt-12 max-w-md">
          <p className="text-xl text-gray-700">
            Make your work easier and organized with Tuga's App
          </p>
        </div>

        <div className="absolute bottom-8 flex gap-2">
            <span className="h-2 w-2 rounded-full bg-gray-300"></span>
            <span className="h-2 w-2 rounded-full bg-black"></span>
            <span className="h-2 w-2 rounded-full bg-gray-300"></span>
        </div>
      </div>
    </main>
  );
}
