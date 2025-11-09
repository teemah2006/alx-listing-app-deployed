import { StaticImageData } from "next/image";



export interface PillProps {
    title: string;
    active?: boolean;
    onClick?: () => void;
}

interface ButtonProps {
  text?: string;
  color?: string;
  action?: ()=> void;
}

export interface PropertyProps {
  id: number | number,
    name: string,
    address: {
      state: string,
      city: string,
      country: string
    },
    rating: number,
    category: string[],
    price: number,
    offers: {
      bed: string,
      shower: string,
      occupants: string
    },
    image: StaticImageData | string,
    discount: string,
    description: string,
    reviews: {
      name: string,
      avatar: StaticImageData | string,
      rating: number,
      comment: string,
    }[]
  }

export interface reviewProps{
      name: string,
      avatar: StaticImageData | string,
      rating: number,
      comment: string,
}

interface CardProps {
  property: PropertyProps,
}

export interface BookingProps {
  propertyName: string,
    price: number,
    bookingFee: number,
    totalNights: number,
    startDate: string,
}

export type { CardProps, ButtonProps };