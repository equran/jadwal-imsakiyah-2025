import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ImsakiyahSchedule } from "@/components/imsakiyah-schedule"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <ImsakiyahSchedule />
      </main>
      <Footer />
    </div>
  )
}

