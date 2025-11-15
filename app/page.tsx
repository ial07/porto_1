import Hero from './home/partials/hero';
import Navbar from './home/partials/navbar';
import Service from './home/partials/service';
import ServiceProcess from './home/partials/services-process';
import TrustedBy from './home/partials/trusted-by';
import UsecaseTabs from './home/partials/usecase-tabs';

export default function Home() {
  return (
    <div className=''>
      <Navbar />
      <Hero />
      <TrustedBy />
      <ServiceProcess />
      <Service />
      <UsecaseTabs />
    </div>
  );
}
