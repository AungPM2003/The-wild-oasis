import "@/app/_styles/globals.css"
import { Metadata } from "next";
import {Josefin_Sans} from "next/font/google"
import Header from "./_components/Header";
export const metadata: Metadata = {
  title: {
    template: '%s | The wild oasis',
    default: 'Welcome from the wild oasis', // a default is required when creating a template
  },
  description:"Luxurious Cabins Hotel from the wild oasis"
}

const josefin = Josefin_Sans({
  subsets:['latin'],
  display:"swap"
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en">
      <body className={`${josefin.className} antialiased bg-primary-950 text-white min-h-screen flex flex-col`}>
      <Header/>
      <div className="flex-1 bg-accent-500 px-8 py-12">
        <main className="max-w-7xl mx-auto bg-red-500">
          {children}
        </main>  
      </div>
      </body>
    </html>
  );
}
