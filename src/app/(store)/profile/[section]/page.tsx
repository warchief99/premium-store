import { notFound } from "next/navigation";

import ActivitySection from "../sections/ActivitySection";
import OrdersSection from "../sections/OrdersSection";
import ListsSection from "../sections/ListsSection";
import CommentsSection from "../sections/CommentsSection";
import AddressesSection from "../sections/AddressesSection";
import GiftCardsSection from "../sections/GiftCardsSection";
import MessagesSection from "../sections/MessagesSection";
import RecentlyViewedSection from "../sections/RecentlyViewedSection";
import AccountSection from "../sections/AccountSection";
import type { ComponentType } from "react";
const sections: Record<string, ComponentType> = {
  activity: ActivitySection,
  orders: OrdersSection,
  lists: ListsSection,
  comments: CommentsSection,
  addresses: AddressesSection,
  "gift-cards": GiftCardsSection,
  messages: MessagesSection,
  "recently-viewed": RecentlyViewedSection,
  account: AccountSection,
};

export default async function ProfileSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const Section = sections[section];

  if (!Section) notFound();

  return <Section />;
}