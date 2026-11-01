import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { jsPDF } from 'jspdf';
import QRCode from 'react-qr-code';
import {
  Download,
  Calendar,
  Ticket as TicketIcon,
  Home,
  CheckCircle,
  Share2,
  Film,
  Sparkles,
} from 'lucide-react';
import { Booking } from '../../types';

interface DigitalTicketCardProps {
  booking: Booking;
}

export const DigitalTicketCard: React.FC<DigitalTicketCardProps> = ({ booking }) => {
  const ticketRef = useRef<HTMLDivElement>(null);

  // Trigger luxury gold confetti burst on ticket reveal
  useEffect(() => {
    const duration = 2.5 * 1000;
    const end = Date.now() + duration;

    const colors = ['#D4AF37', '#E8D49A', '#5B0F1E', '#FFFFFF'];

    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors,
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  }, []);

  // Download PDF using jsPDF
  const handleDownloadPDF = () => {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: [100, 220],
    });

    // Dark luxury velvet background
    doc.setFillColor(10, 10, 12);
    doc.rect(0, 0, 100, 220, 'F');

    // Gold borders
    doc.setDrawColor(212, 175, 55);
    doc.setLineWidth(0.8);
    doc.rect(4, 4, 92, 212);

    // Title
    doc.setTextColor(212, 175, 55);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.text('CINEMA', 50, 16, { align: 'center' });

    doc.setTextColor(180, 175, 185);
    doc.setFontSize(8);
    doc.text('SOVEREIGN LUXURY AUDITORIUM', 50, 21, { align: 'center' });

    // Perforation line
    doc.setLineDashPattern([2, 2], 0);
    doc.setDrawColor(91, 15, 30);
    doc.line(8, 27, 92, 27);
    doc.setLineDashPattern([], 0);

    // Movie details
    doc.setTextColor(245, 239, 230);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text(booking.movie.title.substring(0, 32), 50, 36, { align: 'center' });

    doc.setTextColor(212, 175, 55);
    doc.setFontSize(8);
    doc.text(`${booking.showtime.format} • ${booking.movie.duration}`, 50, 42, { align: 'center' });

    // Cinema & Screen
    doc.setTextColor(180, 175, 185);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.text(booking.cinema.name, 50, 50, { align: 'center' });
    doc.text(booking.screen.name, 50, 55, { align: 'center' });

    // Date & Time Box
    doc.setFillColor(23, 21, 28);
    doc.roundedRect(10, 62, 80, 16, 2, 2, 'F');
    doc.setTextColor(232, 212, 154);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.text(`DATE: ${booking.date}`, 15, 70);
    doc.text(`TIME: ${booking.showtime.startTime}`, 15, 75);

    // Seats Box
    doc.setFillColor(48, 8, 18);
    doc.roundedRect(10, 82, 80, 18, 2, 2, 'F');
    doc.setTextColor(212, 175, 55);
    doc.setFontSize(8);
    doc.text('RESERVED SEATS:', 15, 89);
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text(booking.seats.map((s) => s.id).join(' , '), 15, 96);

    // Patron details
    doc.setTextColor(180, 175, 185);
    doc.setFontSize(7);
    doc.setFont('helvetica', 'normal');
    doc.text(`PATRON: ${booking.customer.fullName.toUpperCase()}`, 12, 110);
    doc.text(`MOBILE: +91 ${booking.customer.mobileNumber}`, 12, 115);
    doc.text(`REF ID: ${booking.bookingRef}`, 12, 120);
    doc.text(`TOTAL PAID: INR ${booking.pricing.total}`, 12, 125);

    // QR instructions
    doc.setTextColor(212, 175, 55);
    doc.setFontSize(8);
    doc.text('SCAN FOR PRIORITY SUITE ADMISSION', 50, 142, { align: 'center' });

    doc.save(`CINEMA-TICKET-${booking.bookingRef}.pdf`);
  };

  // Generate .ics calendar invite
  const handleAddToCalendar = () => {
    const [year, month, day] = booking.date.split('-');
    const startTimeFormatted = booking.showtime.startTime.replace(/[^0-9APM:]/g, '');
    
    const icsData = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//CINEMA Luxury//Movie Ticket//EN',
      'BEGIN:VEVENT',
      `UID:${booking.bookingRef}@cinema.luxury`,
      `SUMMARY:CINÉMA: ${booking.movie.title}`,
      `DESCRIPTION:Showtime at ${booking.cinema.name} (${booking.screen.name}). Seats: ${booking.seats.map((s) => s.id).join(', ')}. Booking Ref: ${booking.bookingRef}`,
      `LOCATION:${booking.cinema.name}, ${booking.cinema.address}`,
      `DTSTART:${year}${month}${day}T190000Z`,
      `DTEND:${year}${month}${day}T220000Z`,
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', `Cinema-${booking.bookingRef}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col items-center max-w-xl mx-auto space-y-8">
      {/* Success Banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center space-y-2"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#5B0F1E]/50 border border-[#D4AF37]/50 text-xs font-mono uppercase text-[#E8D49A]">
          <CheckCircle className="w-4 h-4 text-[#D4AF37]" />
          <span>VIP Reservation Confirmed</span>
        </div>
        <h1 className="font-serif text-3xl md:text-4xl font-black text-gold-gradient tracking-wide">
          Your Story Awaits.
        </h1>
        <p className="text-xs text-[#B3B0B8]">
          Confirmation dispatch sent to <span className="text-[#E8D49A]">{booking.customer.email}</span>
        </p>
      </motion.div>

      {/* Luxury Digital Ticket Physical Representation */}
      <motion.div
        ref={ticketRef}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="w-full relative rounded-3xl overflow-hidden glass-cinema-velvet border-2 border-[#D4AF37]/50 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_30px_rgba(212,175,55,0.25)] select-none"
      >
        {/* Top Header */}
        <div className="p-6 md:p-8 bg-gradient-to-b from-[#300812] to-transparent border-b border-[#D4AF37]/20 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Film className="w-4 h-4 text-[#D4AF37]" />
              <span className="font-serif text-xl font-bold tracking-[0.2em] text-gold-gradient uppercase">
                CINÉMA
              </span>
            </div>
            <p className="text-[9px] uppercase tracking-widest text-[#77747A] mt-0.5">
              Electronic Sovereign Pass
            </p>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-mono text-[#77747A] uppercase block">
              Booking Ref
            </span>
            <span className="font-mono text-sm font-bold text-[#E8D49A]">
              {booking.bookingRef}
            </span>
          </div>
        </div>

        {/* Ticket Body */}
        <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {/* Poster & Title */}
          <div className="flex gap-4 items-center md:col-span-2">
            <img
              src={booking.movie.poster}
              alt={booking.movie.title}
              className="w-20 h-28 object-cover rounded-xl border border-[#D4AF37]/40 shadow-lg flex-shrink-0"
            />
            <div>
              <span className="px-2 py-0.5 rounded text-[9px] font-mono bg-[#5B0F1E] border border-[#D4AF37]/40 text-[#E8D49A]">
                {booking.showtime.format}
              </span>
              <h3 className="font-serif text-xl font-bold text-[#F5EFE6] mt-1.5 leading-tight">
                {booking.movie.title}
              </h3>
              <p className="text-xs text-[#B3B0B8] mt-1">
                {booking.cinema.name} • {booking.screen.name}
              </p>
              <p className="text-[11px] font-mono text-[#D4AF37] mt-1.5">
                {booking.date} • {booking.showtime.startTime}
              </p>
            </div>
          </div>

          {/* QR Code Section */}
          <div className="flex flex-col items-center justify-center p-3 rounded-2xl bg-white/95 border border-[#D4AF37]/50 shadow-md">
            <QRCode value={booking.qrPayload} size={110} />
            <span className="text-[9px] font-mono text-black font-semibold mt-1">
              SCAN AT SCREEN ENTRY
            </span>
          </div>
        </div>

        {/* Perforation Divider with Notch Cutouts */}
        <div className="relative py-2 flex items-center">
          <div className="absolute -left-4 w-8 h-8 rounded-full bg-[#0A0A0C] border-r-2 border-[#D4AF37]/50" />
          <div className="w-full border-t-2 border-dashed border-[#D4AF37]/40" />
          <div className="absolute -right-4 w-8 h-8 rounded-full bg-[#0A0A0C] border-l-2 border-[#D4AF37]/50" />
        </div>

        {/* Ticket Footer Details */}
        <div className="p-6 md:p-8 bg-[#111014]/80 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div>
            <span className="text-[10px] uppercase font-mono text-[#77747A] block">
              Reserved Seats
            </span>
            <div className="flex gap-1.5 mt-1">
              {booking.seats.map((seat) => (
                <span
                  key={seat.id}
                  className="px-2 py-0.5 rounded bg-[#5B0F1E] border border-[#D4AF37]/40 font-mono font-bold text-[#E8D49A]"
                >
                  {seat.id}
                </span>
              ))}
            </div>
          </div>

          <div>
            <span className="text-[10px] uppercase font-mono text-[#77747A] block">
              Patron
            </span>
            <span className="text-xs font-serif font-semibold text-[#F5EFE6] mt-0.5 block">
              {booking.customer.fullName}
            </span>
          </div>

          <div className="text-right">
            <span className="text-[10px] uppercase font-mono text-[#77747A] block">
              Total Amount
            </span>
            <span className="font-serif text-lg font-bold text-gold-gradient">
              ₹{booking.pricing.total}
            </span>
          </div>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full">
        <button
          onClick={handleDownloadPDF}
          className="p-3 rounded-xl glass-cinema border border-[#D4AF37]/40 hover:border-[#D4AF37] text-xs font-semibold uppercase tracking-wider text-[#E8D49A] hover:bg-[#5B0F1E]/30 transition-all flex items-center justify-center gap-2"
        >
          <Download className="w-4 h-4 text-[#D4AF37]" />
          <span>Download PDF</span>
        </button>

        <button
          onClick={handleAddToCalendar}
          className="p-3 rounded-xl glass-cinema border border-[#D4AF37]/40 hover:border-[#D4AF37] text-xs font-semibold uppercase tracking-wider text-[#E8D49A] hover:bg-[#5B0F1E]/30 transition-all flex items-center justify-center gap-2"
        >
          <Calendar className="w-4 h-4 text-[#D4AF37]" />
          <span>Add to Calendar</span>
        </button>

        <Link
          to="/my-tickets"
          className="p-3 rounded-xl glass-cinema border border-[#D4AF37]/40 hover:border-[#D4AF37] text-xs font-semibold uppercase tracking-wider text-[#E8D49A] hover:bg-[#5B0F1E]/30 transition-all flex items-center justify-center gap-2"
        >
          <TicketIcon className="w-4 h-4 text-[#D4AF37]" />
          <span>My Tickets</span>
        </Link>

        <Link
          to="/"
          className="p-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#E8D49A] text-[#0A0A0C] text-xs font-bold uppercase tracking-wider hover:scale-[1.02] shadow-gold-glow transition-all flex items-center justify-center gap-2"
        >
          <Home className="w-4 h-4" />
          <span>Home</span>
        </Link>
      </div>
    </div>
  );
};
