import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return(
      <div className='flex items-center justify-center min-h-screen px-5 py-12 animate-rise'>
        <SignUp />
      </div>
    ) 
}
