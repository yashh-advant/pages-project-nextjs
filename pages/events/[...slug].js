import { useRouter } from 'next/router';
import React from 'react';
import EventList from '../../components/events/event-list';
import ErrorAlert from '../../components/error-alert/error-alert';
import Button from '../../components/ui/button';
import { useQuery } from '@tanstack/react-query';
import { getFilteredEvents } from '../../services/apis/events';

function FilteredEvents() {
  const router = useRouter();

  const filteredData = router.query.slug;

  if (!filteredData) {
    return <p className="center">Loading...</p>;
  }

  const year = +filteredData[0];
  const month = +filteredData[1];

  if (isNaN(month) || isNaN(year) || month < 1 || month > 12) {
    return (
      <>
        <ErrorAlert>
          <p>Invalid filter, Please Adjust Your values</p>
        </ErrorAlert>
        <div className="center">
          <Button link="/events">All Events</Button>
        </div>
      </>
    );
  }

  const { data, error, isLoading } = useQuery({
    queryKey: ['event'],
    queryFn: ({ signal }) => getFilteredEvents({ signal, year, month }),
    enabled: !!filteredData,
  });

  if (isLoading) {
    return <p>loading ...</p>;
  }

  if (error) {
    return (
      <ErrorAlert>
        <p>{error.message || 'failed to load event'}</p>
      </ErrorAlert>
    );
  }

  if (!data || data.length == 0) {
    return (
      <>
        <ErrorAlert>
          <p>No Events Found for choosen filter</p>{' '}
        </ErrorAlert>
        <div className="center">
          <Button link="/events">All Events</Button>
        </div>
      </>
    );
  }

  return (
    <div>
      <EventList items={data} />
    </div>
  );
}

export default FilteredEvents;
