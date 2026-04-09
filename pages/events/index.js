import EventList from '../../components/events/event-list';
import EventsSearch from '../../components/events/events-search';
import { useRouter } from 'next/router';
import { getAllEvents } from '../../services/apis/events';
import Head from 'next/head';

function AllEvents({ events }) {
  const router = useRouter();
  // const events = getAllEvents();
  const findEventsHandler = (year, month) => {
    router.push(`/events/${year}/${month}`);
  };

  return (
    <div>
      <Head>
        <title>All events</title>
        <meta name="description" content="Here all events are listed" />
      </Head>
      <EventsSearch onSearch={findEventsHandler} />
      <EventList items={events} />
    </div>
  );
}

export const getStaticProps = async () => {
  const data = await getAllEvents();

  return {
    props: {
      events: data,
    },
  };
};

export default AllEvents;
