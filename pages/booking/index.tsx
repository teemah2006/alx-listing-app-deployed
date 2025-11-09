'use client';
import BookingForm from "@/components/booking/BookingForm";
import OrderSummary from "@/components/booking/OrderSummary";
import CancellationPolicy from "@/components/booking/CancellationPolicy"
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import axios from "axios";
import { BookingProps } from "@/interfaces";
export default function BookingPage() {
  const router = useRouter();
  const { id } = router.query;
  const [bookingDetails, setbookingDetails] = useState<BookingProps>();
  const [loading, setLoading] = useState(true);

   useEffect(() => {
    const fetchProperty = async () => {
      if (!id) return;
      try {
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/bookings/${id}`);
        setbookingDetails(response.data);
      } catch (error) {
        console.error("Error fetching property details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProperty();
  }, [id]);

  if (loading) return <p className="min-h-screen w-full bg-white flex justify-center items-center">Loading...</p>

  return (
    <div className="container mx-auto p-6">
      <div className="grid grid-cols-2 gap-6">
        <BookingForm />
        {bookingDetails ? <OrderSummary bookingDetails={bookingDetails} /> : null}
        <CancellationPolicy/>
      </div>
    </div>
  );
}

