
import { LoginForm } from '@/components/login-form';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';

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
                        <p className="font-bold text-sm text-black">Canva Design</p>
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
                        <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-black">84%</span>
                    </div>
                 </div>
                <Badge variant="secondary" className="mt-3 rounded-full bg-gray-200 text-gray-700">Design</Badge>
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
