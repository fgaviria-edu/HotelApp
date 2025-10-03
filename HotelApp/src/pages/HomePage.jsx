import Banner from '../components/Banner'
import Rooms from '../components/Rooms'
import About from '../components/About' 
import Ours from '../components/Ours'


export default function HomePage() {
  return (
    <div>
        <Banner/>
        {/* <Rooms/> */}
        <About/>
        <Ours/>
    </div>
  )
}
