"use client";

import { usePathname, useSearchParams,useRouter } from "next/navigation";

const filterBtns= [
    {name:"All Cabins",value:"all"},
    {name:"1-3",value:"small"},
    {name:"4-7",value:"medium"},
    {name:"8-12",value:"large"}
]

export default function Filter() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();
    const search = searchParams?.get('capacity') ?? "all";
    function handleFilter(filter:string){
        const params = new URLSearchParams(searchParams);
        params.set("capacity",filter);
        router.replace(`${pathname}?${params.toString()}`,{scroll:false})
    }
    return (
        <div className="border border-primary-800 flex">
            {
                filterBtns.map((btn) => (
                    <button key={btn.value} className={`px-5 py-2 hover:bg-primary-500 ${search === btn.value ? 'bg-primary-500': ''}` }onClick={() => handleFilter(btn.value)}>{btn.name}</button>
                ))
            }
           
        </div>
    )
}
