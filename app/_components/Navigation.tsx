import Link from "next/link"
import { JSX } from "react"
interface navItems{
  label: string,
  href:string
}
const navItems:navItems[] = [
  {
    label:"Cabins",
    href:"/cabins"
  },
  {
    label:"About",
    href:"/about",
  },
  {
    label:"Guest area",
    href:"/account"
  }
]



export default function Navigation():JSX.Element{
  return(
    <nav className="z-10 text-xl">
      <ul className="flex gap-16 items-center">
        {navItems.map(item => (
          <li key={item.label}>
            <Link href={item.href} className="hover:text-accent-400 transition-colors">
              {item.label}
            </Link>
          </li> 
        ))}
      </ul>
    </nav>
  )
}

// export default function Navigation() {
//   return (
//     <nav className="z-10 text-xl">
//       <ul className="flex gap-16 items-center">
//         <li>
//           <a href="/cabins" className="hover:text-accent-400 transition-colors">
//             Cabins
//           </a>
//         </li>
//         <li>
//           <a href="/about" className="hover:text-accent-400 transition-colors">
//             About
//           </a>
//         </li>
//         <li>
//           <a
//             href="/account"
//             className="hover:text-accent-400 transition-colors"
//           >
//             Guest area
//           </a>
//         </li>
//       </ul>
//     </nav>
//   );
// }
