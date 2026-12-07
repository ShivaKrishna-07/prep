import { SignIn } from '@clerk/nextjs'

export default function Page() {
  return(
    <div className='flex items-center justify-center min-h-[calc(100dvh-4rem)] px-5 py-12 animate-rise'>
      <SignIn />
    </div>
  ) 
}