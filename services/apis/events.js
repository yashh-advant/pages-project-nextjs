export const getAllEvents = async () => {
  const response = await fetch(
    process.env.FIREBASE_URI
  );

  const data = await response.json();

  const result = [];

  Object.keys(data).map(key => result.push({ id: key, ...data[key] }));

  return result;
};

export const getFeaturedEvents = async () => {
  const allEvents = await getAllEvents();
  const featuredEvents = allEvents.filter(event => event.isFeatured == true);
  return featuredEvents;
};

export const getFilteredEvents = async ({ year, month }) => {
  const events = await getAllEvents();
  let filteredEvents = events.filter(event => {
    const eventDate = new Date(event.date);
    return eventDate.getFullYear() === year && eventDate.getMonth() === month - 1;
  });

  return filteredEvents;
};
