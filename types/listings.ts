import type { Prisma } from "@/generated/prisma/client";

export type PropertyCardData = Prisma.PropertyGetPayload<{
  include: { location: true; images: true; agent: { include: { user: true } } };
}>;

export type LandCardData = Prisma.LandGetPayload<{
  include: { location: true; images: true; agent: { include: { user: true } } };
}>;

export type PropertyDetailData = Prisma.PropertyGetPayload<{
  include: {
    location: true;
    images: true;
    amenities: true;
    agent: { include: { user: true } };
  };
}>;

export type LandDetailData = Prisma.LandGetPayload<{
  include: {
    location: true;
    images: true;
    amenities: true;
    polygonPoints: true;
    agent: { include: { user: true } };
  };
}>;
