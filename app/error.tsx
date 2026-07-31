"use client"

type ErrorProps = {
  error:Error & {digest?:string};
  unstable_retry:()=>void;
}

export default function Error({error,unstable_retry}:ErrorProps) {
  return (
    <main className='flex justify-center items-center flex-col gap-6'>
      <h1 className='text-3xl font-semibold'>Something went wrong!</h1>
      <p className='text-lg'>{error.message}</p>

      <button className='inline-block bg-accent-500 text-primary-800 px-6 py-3 text-lg' onClick={unstable_retry}>
        Try again
      </button>
    </main>
  );
}
