import { Link } from 'react-router-dom'
import NavBar from '../Components/NavBar'

function Home({name, googlelink, walink, linkedinlink, img, shortbio, about}) {
  return (
    <>
     <header className='bg-gray-200 h-screen'>
      
      <section className='flex max-w-7xl mx-auto'>
        <div className='h-screen w-1/2'>
          <div className='flex items-center px-20 py-32'>
            <div className=''>
              <p className='text-2xl font-medium mb-16'>Hi, I am</p>
              <h1 className='text-5xl mb-3 font-bold'>{name}</h1>
              <p className='text-xl text-gray-500 mb-12'>Data Analyst </p>
              <div className='flex gap-8 items-center'>
                <Link to={googlelink}><i class="ri-google-line text-3xl font-bold bg-gray-300 py-4 px-4 rounded-2xl border-b-4 border-black"></i></Link>
                <Link to={walink}><i class="ri-whatsapp-line text-3xl bg-gray-300 py-4 px-4 rounded-2xl border-b-4 border-black"></i></Link>
                <Link to={linkedinlink}><i class="ri-linkedin-line font-bold text-3xl bg-gray-300 py-4 px-4 rounded-2xl border-b-4 border-black"></i></Link>
              </div>
            </div>
          </div>
        </div>
        <div className='w-1/2 h-screen'>
          <div className='flex justify-center items-center'>
            <div className='bg-gray-100 imgcard flex justify-center items-center'>
                <img src={img} alt="" className='h-full' />
            </div>
          </div>
        </div>
      </section>

     </header>
      <section className='bg-black h-80 flex justify-center items-center'>
        <div className='max-w-7xl mx-auto'>
            <p className='name text-white mb-10 text-3xl'>Data Analyst</p>
            <p className='text-gray-300 font-medium'>{shortbio}</p>
            </div>
      </section>

      <section className='bg-radial from-white via-gray-200 to-gray-200 py-32'>
        <div className='max-w-7xl mx-auto '>
          <div className='flex flex-col justify-center items-center'>
            <h3 className='border-4 w-3/12 tracking-[0.9rem] mb-6 py-4 px-4 border-black text-center font-bold'>ABOUT ME</h3>
            <p className='text-sm mx-12 italic text-center mb-20'>{about}</p>
            <p className='font-bold text-center uppercase text-lg mb-12'>| <span className=''>Explore</span> |</p>
            <img src="./images/zigzag.png" alt="" className='mb-36' />
          </div>
          <div className='grid grid-cols-2 items-center justify-center gap-12 mb-36'>
            <div>
              <h3 className='text-xl flex items-center mb-4 font-medium tracking-[0.15rem] uppercase'>
                <i class="ri-database-2-fill text-gray-300 text-5xl"></i>
                <span className='-ml-5'>Database</span></h3>
                <p className='text-sm text-gray-500'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Est, animi beatae vero officiis labore nulla dolores, aliquam quia cum veniam ipsum, impedit aliquid inventore temporibus harum iusto. Autem, sed illo.</p>
            </div>
            <div>
              <h3 className='text-xl flex items-center mb-4 font-medium tracking-[0.15rem] uppercase'>
                <i class="ri-creative-commons-by-line text-gray-300 text-5xl"></i>
                <span className='-ml-5'>communication skill</span></h3>
                <p className='text-sm text-gray-500'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Est, animi beatae vero officiis labore nulla dolores, aliquam quia cum veniam ipsum, impedit aliquid inventore temporibus harum iusto. Autem, sed illo.</p>
            </div>
            <div>
              <h3 className='text-xl flex items-center mb-4 font-medium tracking-[0.15rem] uppercase'>
                <i class="ri-tools-fill text-gray-300 text-5xl"></i>
                <span className='-ml-5'>MAINTENANCE</span></h3>
                <p className='text-sm text-gray-500'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Est, animi beatae vero officiis labore nulla dolores, aliquam quia cum veniam ipsum, impedit aliquid inventore temporibus harum iusto. Autem, sed illo.</p>
            </div>
          </div>

          <div className='flex justify-center items-center mb-24 flex-col'>
            <img src="./images/zigzag.png" alt="" className='mb-24' />
            <h3 className='border-4 w-3/12 tracking-[0.9rem] mb-6 py-4 px-4 border-black text-center font-bold uppercase'>Skills</h3>
          </div>
          <div className='max-w-4xl mx-auto mb-36'>
            <h4 className='text-xl font-bold uppercase mb-16'>Using now:</h4>
            <div className='grid grid-cols-4'>
              <div className='flex flex-col items-center'>
                <img src="./images/sql.png" alt="" className='h-20 mb-4' />
                <p className='text-xl font-medium'>SQL</p>
              </div>
              <div className='flex flex-col items-center'>
                <img src="./images/powerbi.png" alt="" className='h-20 mb-4' />
                <p className='text-xl font-medium'>Power BI</p>
              </div>
              <div className='flex flex-col items-center'>
                <img src="./images/excel.png" alt="" className='h-20 mb-4' />
                <p className='text-xl font-medium'>Excel</p>
              </div>
              <div className='flex flex-col items-center'>
                <img src="./images/data.png" alt="" className='h-20 mb-4' />
                <p className='text-xl font-medium'>Statistical Analysis</p>
              </div>
            </div>
          </div>
        </div>

        <div className='bg-[url(./images/projectbg.png)] bg-cover bg-center bg-no-repeat h-96 flex justify-center items-center'>
          <h3 className='border-4 w-3/12 tracking-[0.9rem] mb-6 py-4 px-4 border-black text-center font-bold uppercase'>Projects</h3>
        </div>
        <div className='my-28 max-w-7xl mx-auto grid grid-cols-3 gap-8'>
          <div class="relative flex flex-col rounded-xl bg-white bg-clip-border text-gray-700 shadow-md">
            <video src="./paulfolder/vid.mp4" loop autoPlay muted className=' mx-4 -mt-6 rounded-xl'></video>
          <div class="p-6">
            <h5 class="mb-2 block font-sans text-xl font-semibold leading-snug tracking-normal text-blue-gray-900 antialiased">Gig HR Dashboard Analysis</h5>
          </div>
          <div class="p-6 pt-0">
            <button data-ripple-light="true" type="button" class="select-none rounded-lg bg-gray-400 py-3 px-6 text-center align-middle font-sans text-xs font-bold uppercase text-white shadow-md shadow-gray-400/20 transition-all hover:shadow-lg hover:shadow-gray-900/40 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"><a href="./paulfolder/GiG Hr dashboard (1).pdf" target='_blank' rel='noopener noreferrer'>View project</a></button>
          </div>
        </div>


          <div class="relative flex flex-col rounded-xl bg-white bg-clip-border text-gray-700 shadow-md">
            <video src="./paulfolder/vid2.mp4" loop autoPlay muted className=' mx-4 -mt-6 rounded-xl'></video>
          <div class="p-6">
            <h5 class="mb-2 block font-sans text-xl font-semibold leading-snug tracking-normal text-blue-gray-900 antialiased">Super Store Dashboard II</h5>
          </div>
          <div class="p-6 pt-0">
            <button data-ripple-light="true" type="button" class="select-none rounded-lg bg-gray-400 py-3 px-6 text-center align-middle font-sans text-xs font-bold uppercase text-white shadow-md shadow-gray-400/20 transition-all hover:shadow-lg hover:shadow-gray-900/40 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"><a href="./paulfolder/superstore1.pdf" target='_blank' rel='noopener noreferrer'>View project</a></button>
          </div>
        </div>
          
          
          <div class="relative flex flex-col rounded-xl bg-white bg-clip-border text-gray-700 shadow-md">
            <video src="./paulfolder/vid3.mp4" loop autoPlay muted className=' mx-4 -mt-6 rounded-xl'></video>
          <div class="p-6">
            <h5 class="mb-2 block font-sans text-xl font-semibold leading-snug tracking-normal text-blue-gray-900 antialiased">Super Store Dashboard</h5>
          </div>
          <div class="p-6 pt-0">
            <button data-ripple-light="true" type="button" class="select-none rounded-lg bg-gray-400 py-3 px-6 text-center align-middle font-sans text-xs font-bold uppercase text-white shadow-md shadow-gray-400/20 transition-all hover:shadow-lg hover:shadow-gray-900/40 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"><a href="./paulfolder/Super Store Dashboard.pdf" target='_blank' rel='noopener noreferrer'>View project</a></button>
          </div>
        </div>

          <div class="relative flex flex-col rounded-xl bg-white bg-clip-border text-gray-700 shadow-md">
            <video src="./paulfolder/vid4.mp4" loop autoPlay muted className=' mx-4 -mt-6 rounded-xl'></video>
          <div class="p-6">
            <h5 class="mb-2 block font-sans text-xl font-semibold leading-snug tracking-normal text-blue-gray-900 antialiased">Sales Dashboard</h5>
          </div>
          <div class="p-6 pt-0">
            <button data-ripple-light="true" type="button" class="select-none rounded-lg bg-gray-400 py-3 px-6 text-center align-middle font-sans text-xs font-bold uppercase text-white shadow-md shadow-gray-400/20 transition-all hover:shadow-lg hover:shadow-gray-900/40 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"><a href="./paulfolder/sales Dashboard.m.pdf" target='_blank' rel='noopener noreferrer'>View project</a></button>
          </div>
        </div>


          <div class="relative flex flex-col rounded-xl bg-white bg-clip-border text-gray-700 shadow-md">
            <video src="./paulfolder/vid5.mp4" loop autoPlay muted className=' mx-4 -mt-6 rounded-xl'></video>
          <div class="p-6">
            <h5 class="mb-2 block font-sans text-xl font-semibold leading-snug tracking-normal text-blue-gray-900 antialiased">Logic Pizza Dashboard</h5>
          </div>
          <div class="p-6 pt-0">
            <button data-ripple-light="true" type="button" class="select-none rounded-lg bg-gray-400 py-3 px-6 text-center align-middle font-sans text-xs font-bold uppercase text-white shadow-md shadow-gray-400/20 transition-all hover:shadow-lg hover:shadow-gray-900/40 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"><a href="./paulfolder/pizza.pdf" target='_blank' rel='noopener noreferrer'>View project</a></button>
          </div>
        </div>
        </div>
       


        <div className='max-w-4xl mx-auto'>
          <div className='flex justify-center items-center'>
            <h3 className='border-4 w-3/12 tracking-[0.9rem] mb-6 py-4 px-8 border-black text-center font-bold uppercase'>Contact</h3>
          </div>
          <p className='text-sm text-center'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias necessitatibus harum doloribus blanditiis, vitae modi, ipsum nulla itaque quidem saepe deserunt delectus placeat vero minima. Sit harum incidunt eum adipisci.</p>
        </div>
      </section>
    </>
  )
}

export default Home