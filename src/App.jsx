import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BookNowSection from './components/BookNowSection';
import Services from './components/Services';
import PopularRoutes from './components/PopularRoutes';
import Tariff from './components/Tariff';
import About from './components/About';
import HowItWorks from './components/HowItWorks';
import WhyChooseUs from './components/WhyChooseUs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWhatsAppButton from './components/FloatingWhatsAppButton';
import BookingModal from './components/BookingModal';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState('minimum-trip');

  const [bookingIntent, setBookingIntent] = useState({
    serviceId: 'minimum-trip',
    tripType: 'one-way',
    destination: '',
    destinationMeta: null,
    pickup: 'Tenkasi',
    pickupMeta: null,
    serviceTitle: '',
    timestamp: 0,
  });

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
  };

  const handleOpenBooking = (serviceData = 'minimum-trip') => {
    let serviceId = 'minimum-trip';
    let tripType = 'city-use';
    let destination = '';
    let destinationMeta = null;
    let pickup = 'Tenkasi';
    let pickupMeta = null;
    let serviceTitle = '';

    if (typeof serviceData === 'string') {
      serviceId = serviceData;
      setSelectedServiceId(serviceData);
      switch (serviceData) {
        case 'minimum-trip':
          tripType = 'city-use';
          destination = 'Tenkasi Local';
          serviceTitle = 'Minimum Trip';
          break;
        case 'city-local-trip':
          tripType = 'city-use';
          destination = 'Ex: Tenkasi to Tenkasi, Pavoorchatram to Pavoorchatram';
          serviceTitle = 'City Local Trip';
          break;
        case 'local-trip':
          tripType = 'round-trip';
          destination = 'Tirunelveli / Rajapalayam';
          serviceTitle = 'Local Out-of-Town Trip';
          break;
        case 'same-day-return':
          tripType = 'round-trip';
          destination = 'Madurai / Thiruvananthapuram / Nagercoil / Thoothukudi';
          serviceTitle = 'Same-Day Return Trip';
          break;
        case 'outstation-trip':
          tripType = 'round-trip';
          destination = 'Outstation Tour';
          serviceTitle = 'Outstation Trip';
          break;
        case 'one-way-drop':
          tripType = 'one-way';
          destination = 'Tirunelveli / Madurai';
          serviceTitle = 'One-Way Drop';
          break;
        default:
          tripType = 'one-way';
          destination = '';
          serviceTitle = 'Acting Driver Booking';
      }
    } else if (typeof serviceData === 'object' && serviceData !== null) {
      serviceId = serviceData.serviceId || 'one-way-drop';
      setSelectedServiceId(serviceId);
      tripType =
        serviceData.tripType ||
        (serviceId === 'outstation-trip' || serviceId === 'local-trip'
          ? 'round-trip'
          : serviceId === 'city-local-trip' || serviceId === 'minimum-trip'
          ? 'city-use'
          : 'one-way');
      destination = serviceData.destination || '';
      destinationMeta = serviceData.destinationMeta || null;
      pickup = serviceData.pickup || 'Tenkasi';
      pickupMeta = serviceData.pickupMeta || null;
      serviceTitle =
        serviceData.title ||
        serviceData.serviceTitle ||
        (serviceData.destination ? `${serviceData.destination} Trip` : 'Acting Driver Booking');
    }

    setBookingIntent({
      serviceId,
      tripType,
      destination,
      destinationMeta,
      pickup,
      pickupMeta,
      serviceTitle,
      timestamp: Date.now(),
    });

    const target = document.getElementById('book-now');
    if (target) {
      const navOffset = 72;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0B1628] selection:bg-[#0B1628] selection:text-[#F8FAFC] flex flex-col">
      <Navbar onOpenBooking={handleOpenBooking} />

      <main className="flex-grow">
        <Hero onOpenBooking={handleOpenBooking} />
        <BookNowSection bookingIntent={bookingIntent} />
        <Services onOpenBooking={handleOpenBooking} />
        <PopularRoutes onOpenBooking={handleOpenBooking} />
        <Tariff onOpenBooking={handleOpenBooking} />
        <About onOpenBooking={handleOpenBooking} />
        <HowItWorks onOpenBooking={handleOpenBooking} />
        <WhyChooseUs onOpenBooking={handleOpenBooking} />
        <Contact />
      </main>

      <Footer onOpenBooking={handleOpenBooking} />

      <FloatingWhatsAppButton onOpenBooking={handleOpenBooking} />

      <BookingModal
        isOpen={isBookingOpen}
        onClose={handleCloseBooking}
        initialServiceId={selectedServiceId}
      />
    </div>
  );
}
