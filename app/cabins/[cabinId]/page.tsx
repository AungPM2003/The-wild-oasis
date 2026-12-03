import Reservation from "@/app/_components/Reservation";
import Spinner from "@/app/_components/Spinner";
import { getCabin, getCabins } from "@/app/_lib/data-service";
import Cabin from "@/app/_components/Cabin";
import { Suspense } from "react";

type PageProps = {
    params:Promise<{cabinId:string}>
}

export async function generateMetadata({params}:PageProps){
    const {cabinId} = await params
    const {name} = await getCabin(cabinId)
    return {
        title:`Cabin ${name}`
    }
}

export async function generateStaticParams(){ 
    const cabins = await getCabins()
    const cabinIds = cabins.map((cabin) => ({cabinId :String(cabin.id)}))
    return cabinIds
}

export default async function Page({params}:PageProps) {
    const {cabinId} = await params
    const cabin = await getCabin(cabinId);
    
  return (
    <div className="max-w-6xl mx-auto mt-8">
      <Cabin cabin={cabin}/>

      <div>
        <h2 className="text-5xl font-semibold text-center text-accent-400">
          Reserve {cabin.name} today. Pay on arrival.
        </h2>
      </div>

      <Suspense fallback={<Spinner/>}>
        <Reservation cabin={cabin}/>
      </Suspense>
    </div>
  );
}
