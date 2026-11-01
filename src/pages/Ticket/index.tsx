import React, { useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { DigitalTicketCard } from '../../components/tickets/DigitalTicketCard';
import { useTicketStore } from '../../store/useTicketStore';
import { useAudioStore } from '../../store/useAudioStore';

export const TicketPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const { getTicketById, tickets } = useTicketStore();
  const setFadeVolume = useAudioStore((s) => s.setFadeVolume);

  // Audio behavior requirement from Section 7: "Ticket page: fade music back in"
  useEffect(() => {
    setFadeVolume(0.65, 1.5);
  }, [setFadeVolume]);

  const booking = (location.state as any)?.booking || (id ? getTicketById(id) : tickets[0]);

  if (!booking) {
    return (
      <div className="min-h-screen bg-[#0A0A0C] flex flex-col items-center justify-center p-6 text-center">
        <h2 className="font-serif text-2xl font-bold text-[#F5EFE6]">
          Ticket Not Found
        </h2>
        <p className="text-xs text-[#77747A] mt-2 mb-6">
          The requested electronic ticket could not be located in our sovereign registry.
        </p>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E8D49A] text-[#0A0A0C] text-xs font-bold uppercase tracking-widest"
        >
          Return to Cinema
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0C] pt-28 pb-24 px-4 sm:px-6 lg:px-8">
      <DigitalTicketCard booking={booking} />
    </div>
  );
};
