'use client'

import styled from "@emotion/styled";
import Bottomgradient from "@/components/common/bottomgradient";
import Navbar from "@/components/common/navbar";
import AddTicketButton from "@/components/home/addticketbutton";
import HomeHeader from "@/components/home/homeheader";
import TicketBox from "@/components/home/ticketbox";
import TicketFilters from "@/components/home/ticketfilters";
import { indexedDbTickets } from "@/data/tickets/indexeddb";
import { sampleTickets } from "@/data/tickets/sampletickets";
import useTicketFeed from "@/hooks/useTicketFeed";

export default function Home() {
  const feed = useTicketFeed(indexedDbTickets, sampleTickets);
  return (
    <HomeLayout>
      <HomeHeader />
      <AddTicketButton onRegister={feed.registerTicket} />
      <TicketFilters day={feed.day} location={feed.location} onDayChange={feed.setDay} onLocationChange={feed.setLocation} />
      {feed.loadError && <StorageAlert role="alert">이 브라우저에 저장한 티켓을 불러오지 못했어요.</StorageAlert>}
      <TicketBox tickets={feed.tickets} />
      <Bottomgradient />
      <Navbar />
    </HomeLayout>
  );
}

const StorageAlert = styled.p`
  color: white;
`;

const HomeLayout = styled.section`
  min-height: 100vh;
  min-height: 100dvh;
  background: url("/assets/background.svg") center / cover no-repeat;
`;
