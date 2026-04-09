import React from 'react';
import EventList from '../components/events/event-list';
import { getAllEvents, getFeaturedEvents } from '../services/apis/events';
import Head from 'next/head';

function HomePage({ featuredEvents }) {
  return (
    <div>
      <Head>
        <title>NextEvents</title>
        <meta name="description" content="Find a lot of great events that allow you to evolve..." />
      </Head>
      <EventList items={featuredEvents} />
    </div>
  );
}

export const getStaticProps = async () => {
  const data = await getFeaturedEvents();

  return {
    props: { featuredEvents: data },
  };
};

export default HomePage;
