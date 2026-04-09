import React from 'react';
import EventSummary from '../../components/event-detail/event-summary';
import EventLogistics from '../../components/event-detail/event-logistics';
import EventContent from '../../components/event-detail/event-content';
import { getAllEvents, getFeaturedEvents } from '../../services/apis/events';

function EventDetails({ event }) {
  if (!event) {
    return <p>No Event Found</p>;
  }

  return (
    <>
      <EventSummary title={event.title} />
      <EventLogistics
        date={event.date}
        image={event.image}
        address={event.location}
        imageAlt={event.title}
      />
      <EventContent>
        <p>{event.description}</p>
      </EventContent>
    </>
  );
}

export const getStaticProps = async ({ params }) => {
  const { eventId } = params;
  const events = await getAllEvents();
  const event = events.find(event => event.id == eventId);
  if (!event) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      event,
    },
    revalidate: 30,
  };
};

export const getStaticPaths = async () => {
  const events = await getFeaturedEvents();
  const eventIds = events.map(event => ({ params: { eventId: event.id } }));

  return {
    paths: eventIds,
    fallback: 'blocking',
  };
};

export default EventDetails;
