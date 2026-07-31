"use client"
import Link from "next/link";
import { useParams } from "next/navigation";

function NotFound() {
    const {cabinId} = useParams<{cabinId:string}>()
  return (
    <main className='text-center space-y-6 mt-4'>
      <h1 className='text-3xl font-semibold'>
        The cabin {cabinId} could not be found!
      </h1>
      <Link
        href='/cabins'
        className='inline-block bg-accent-500 text-primary-800 px-6 py-3 text-lg'
      >
        Go back to All Cabins
      </Link>
    </main>
  );
}

export default NotFound;
