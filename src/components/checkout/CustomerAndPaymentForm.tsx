import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CreditCard,
  QrCode,
  Lock,
  AlertCircle,
  CheckCircle2,
  Loader2,
  Sparkles,
  ShieldAlert,
} from 'lucide-react';
import QRCode from 'react-qr-code';
import { useBookingStore } from '../../store/useBookingStore';
import { useTicketStore } from '../../store/useTicketStore';
import { useAudioStore } from '../../store/useAudioStore';
import { Booking } from '../../types';

// Zod Schema for Customer & Payment Validation
const checkoutSchema = z.object({
  fullName: z.string().min(3, 'Full legal name is required (min 3 chars)'),
  email: z.string().email('Valid email address required for digital ticket dispatch'),
  mobileNumber: z
    .string()
    .regex(/^[6-9]\d{9}$/, 'Enter valid 10-digit Indian mobile number (starts with 6-9)'),
  paymentMethod: z.enum(['upi', 'card']),
  upiId: z.string().optional(),
  cardNumber: z.string().optional(),
  cardExpiry: z.string().optional(),
  cardCvv: z.string().optional(),
  cardHolderName: z.string().optional(),
}).superRefine((data, ctx) => {
  if (data.paymentMethod === 'upi') {
    if (!data.upiId || !data.upiId.includes('@')) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['upiId'],
        message: 'Enter a valid UPI VPA handle (e.g. yourname@okhdfcbank)',
      });
    }
  } else if (data.paymentMethod === 'card') {
    const cleanCard = (data.cardNumber || '').replace(/\s+/g, '');
    if (cleanCard.length < 15 || cleanCard.length > 16) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['cardNumber'],
        message: 'Valid 16-digit card number required',
      });
    }
    if (!data.cardExpiry || !/^(0[1-9]|1[0-2])\/\d{2}$/.test(data.cardExpiry)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['cardExpiry'],
        message: 'Format MM/YY required',
      });
    }
    if (!data.cardCvv || data.cardCvv.length < 3) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['cardCvv'],
        message: '3-digit CVV required',
      });
    }
  }
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

interface CustomerAndPaymentFormProps {
  onSuccess: (booking: Booking) => void;
}

export const CustomerAndPaymentForm: React.FC<CustomerAndPaymentFormProps> = ({ onSuccess }) => {
  const {
    selectedMovie,
    selectedCinema,
    selectedShowtime,
    selectedDate,
    selectedSeats,
    selectedSnacks,
    appliedOffer,
    customerDetails,
    setCustomerDetails,
    getPricing,
    resetBooking,
  } = useBookingStore();

  const { addTicket } = useTicketStore();
  const playSuccessSound = useAudioStore((s) => s.playSuccessSound);

  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'success' | 'failed'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const pricing = getPricing();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: customerDetails.fullName || '',
      email: customerDetails.email || '',
      mobileNumber: customerDetails.mobileNumber || '',
      paymentMethod: 'upi',
      upiId: 'cinema.patron@okhdfcbank',
      cardNumber: '4532 8920 1827 9940',
      cardExpiry: '12/28',
      cardCvv: '782',
      cardHolderName: 'PRABU SHANKAR',
    },
  });

  const paymentMethod = watch('paymentMethod');

  const onSubmit = async (data: CheckoutFormData) => {
    setCustomerDetails({
      fullName: data.fullName,
      email: data.email,
      mobileNumber: data.mobileNumber,
    });

    setPaymentStatus('processing');
    setErrorMessage('');

    // Simulate luxury payment gateway network latency
    setTimeout(() => {
      // 98% simulated success in demo mode
      const isSuccess = Math.random() > 0.05;

      if (isSuccess && selectedMovie && selectedShowtime) {
        setPaymentStatus('success');
        playSuccessSound();

        const bookingRef = `CNM-${Math.floor(100000 + Math.random() * 900000)}`;
        const seatNumbers = selectedSeats.map((s) => s.id).join(',');
        const newBooking: Booking = {
          id: `bkg-${Date.now()}`,
          bookingRef,
          movie: selectedMovie,
          cinema: selectedCinema,
          screen: selectedCinema.screens[0],
          date: selectedDate,
          showtime: selectedShowtime,
          seats: selectedSeats,
          snacks: selectedSnacks,
          customer: {
            fullName: data.fullName,
            email: data.email,
            mobileNumber: data.mobileNumber,
          },
          pricing,
          paymentMethod: data.paymentMethod,
          status: 'confirmed',
          createdAt: new Date().toISOString(),
          qrPayload: `CINEMA:${bookingRef}:${selectedMovie.title}:${seatNumbers}`,
        };

        addTicket(newBooking);

        setTimeout(() => {
          onSuccess(newBooking);
        }, 800);
      } else {
        setPaymentStatus('failed');
        setErrorMessage('Simulated Authorization Timeout from Bank Server. Please retry.');
      }
    }, 2200);
  };

  return (
    <div className="space-y-8">
      {/* Demo Warning Pill */}
      <div className="p-3 rounded-xl bg-[#5B0F1E]/30 border border-[#D4AF37]/30 flex items-center gap-2.5 text-xs text-[#E8D49A]">
        <ShieldAlert className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
        <span>
          <strong>DEMO MODE ACTIVE:</strong> No real currency will be charged. Mock payment gateway simulator is running.
        </span>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* 1. Patron Information */}
        <div className="glass-cinema rounded-2xl p-6 border border-[#D4AF37]/30 shadow-xl space-y-4">
          <div className="flex items-center gap-2 border-b border-[#300812] pb-3">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <h3 className="font-serif text-lg font-bold text-[#F5EFE6]">
              1. Patron Reservation Credentials
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs uppercase font-mono tracking-wider text-[#B3B0B8] mb-1">
                Full Name *
              </label>
              <input
                {...register('fullName')}
                placeholder="e.g. Lord Sterling"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#17151C] border border-[#D4AF37]/30 text-sm text-[#F5EFE6] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]"
              />
              {errors.fullName && (
                <p className="text-red-400 text-[11px] mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.fullName.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs uppercase font-mono tracking-wider text-[#B3B0B8] mb-1">
                Email Address *
              </label>
              <input
                {...register('email')}
                type="email"
                placeholder="patron@royalcinema.com"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#17151C] border border-[#D4AF37]/30 text-sm text-[#F5EFE6] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]"
              />
              {errors.email && (
                <p className="text-red-400 text-[11px] mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs uppercase font-mono tracking-wider text-[#B3B0B8] mb-1">
                Mobile Number *
              </label>
              <input
                {...register('mobileNumber')}
                type="tel"
                placeholder="9876543210"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#17151C] border border-[#D4AF37]/30 text-sm text-[#F5EFE6] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]"
              />
              {errors.mobileNumber && (
                <p className="text-red-400 text-[11px] mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.mobileNumber.message}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* 2. Mock Payment Options */}
        <div className="glass-cinema rounded-2xl p-6 border border-[#D4AF37]/30 shadow-xl space-y-6">
          <div className="flex items-center justify-between border-b border-[#300812] pb-3">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-[#D4AF37]" />
              <h3 className="font-serif text-lg font-bold text-[#F5EFE6]">
                2. Encrypted Payment Channel
              </h3>
            </div>
            <span className="text-[10px] font-mono uppercase text-emerald-400 flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> 256-Bit SSL
            </span>
          </div>

          {/* Payment Method Switcher Tabs */}
          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => setValue('paymentMethod', 'upi')}
              className={`p-4 rounded-xl border text-left transition-all flex items-center gap-3 ${
                paymentMethod === 'upi'
                  ? 'bg-gradient-to-r from-[#5B0F1E]/70 to-[#300812]/90 border-[#D4AF37] shadow-gold-glow'
                  : 'bg-[#17151C]/60 border-white/10 hover:border-white/20'
              }`}
            >
              <QrCode className="w-6 h-6 text-[#D4AF37]" />
              <div>
                <div className="font-serif font-bold text-sm text-[#F5EFE6]">
                  Instant UPI & QR
                </div>
                <div className="text-[10px] text-[#77747A]">
                  Google Pay, PhonePe, Paytm
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setValue('paymentMethod', 'card')}
              className={`p-4 rounded-xl border text-left transition-all flex items-center gap-3 ${
                paymentMethod === 'card'
                  ? 'bg-gradient-to-r from-[#5B0F1E]/70 to-[#300812]/90 border-[#D4AF37] shadow-gold-glow'
                  : 'bg-[#17151C]/60 border-white/10 hover:border-white/20'
              }`}
            >
              <CreditCard className="w-6 h-6 text-[#D4AF37]" />
              <div>
                <div className="font-serif font-bold text-sm text-[#F5EFE6]">
                  Debit / Credit Card
                </div>
                <div className="text-[10px] text-[#77747A]">
                  Visa, Mastercard, Amex
                </div>
              </div>
            </button>
          </div>

          {/* UPI View */}
          {paymentMethod === 'upi' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 rounded-xl bg-[#111014] border border-[#300812]"
            >
              {/* Dynamic QR Code */}
              <div className="flex flex-col items-center justify-center p-4 bg-white rounded-xl">
                <QRCode
                  value={`upi://pay?pa=cinema.patron@okhdfcbank&pn=CINEMA_IMAX&am=${pricing.total}&cu=INR`}
                  size={140}
                />
                <span className="text-[10px] font-mono text-black font-semibold mt-2">
                  Scan to Pay ₹{pricing.total}
                </span>
              </div>

              {/* UPI ID Input */}
              <div className="flex flex-col justify-center space-y-3">
                <span className="text-xs text-[#B3B0B8]">
                  Or enter your Virtual Payment Address (VPA):
                </span>
                <input
                  {...register('upiId')}
                  placeholder="username@okhdfcbank"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#17151C] border border-[#D4AF37]/30 text-sm text-[#F5EFE6] focus:border-[#D4AF37] focus:outline-none"
                />
                {errors.upiId && (
                  <p className="text-red-400 text-[11px] flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.upiId.message}
                  </p>
                )}
                <span className="text-[10px] text-[#77747A]">
                  A collect request will be triggered on your registered banking app.
                </span>
              </div>
            </motion.div>
          )}

          {/* Card View */}
          {paymentMethod === 'card' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4 p-4 rounded-xl bg-[#111014] border border-[#300812]"
            >
              <div>
                <label className="block text-xs uppercase font-mono tracking-wider text-[#B3B0B8] mb-1">
                  Cardholder Name
                </label>
                <input
                  {...register('cardHolderName')}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#17151C] border border-[#D4AF37]/30 text-sm text-[#F5EFE6]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase font-mono tracking-wider text-[#B3B0B8] mb-1">
                  Card Number
                </label>
                <input
                  {...register('cardNumber')}
                  maxLength={19}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#17151C] border border-[#D4AF37]/30 text-sm font-mono text-[#F5EFE6]"
                />
                {errors.cardNumber && (
                  <p className="text-red-400 text-[11px] mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.cardNumber.message}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase font-mono tracking-wider text-[#B3B0B8] mb-1">
                    Expiry (MM/YY)
                  </label>
                  <input
                    {...register('cardExpiry')}
                    maxLength={5}
                    placeholder="12/28"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#17151C] border border-[#D4AF37]/30 text-sm font-mono text-[#F5EFE6]"
                  />
                  {errors.cardExpiry && (
                    <p className="text-red-400 text-[11px] mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.cardExpiry.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs uppercase font-mono tracking-wider text-[#B3B0B8] mb-1">
                    CVV
                  </label>
                  <input
                    {...register('cardCvv')}
                    maxLength={4}
                    type="password"
                    placeholder="•••"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#17151C] border border-[#D4AF37]/30 text-sm font-mono text-[#F5EFE6]"
                  />
                  {errors.cardCvv && (
                    <p className="text-red-400 text-[11px] mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.cardCvv.message}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* Error Alert if payment failed */}
          {paymentStatus === 'failed' && (
            <div className="p-4 rounded-xl bg-red-950/40 border border-red-500/50 text-red-300 text-xs flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-400" />
                <span>{errorMessage}</span>
              </div>
              <button
                type="submit"
                className="px-3 py-1 rounded bg-red-600 text-white font-mono text-xs uppercase hover:bg-red-500"
              >
                Retry
              </button>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={paymentStatus === 'processing'}
            className="w-full py-4 rounded-xl font-bold uppercase tracking-[0.25em] text-xs bg-gradient-to-r from-[#D4AF37] via-[#E8D49A] to-[#D4AF37] text-[#0A0A0C] shadow-gold-glow hover:scale-[1.01] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {paymentStatus === 'processing' ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Authorizing VIP Reservation...</span>
              </>
            ) : (
              <span>Authorize Payment & Generate Ticket (₹{pricing.total})</span>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
