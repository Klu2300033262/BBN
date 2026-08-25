import React, { useEffect, useState } from "react";
import axios from "axios";
import "./activities.css";

const Activities = () => {
    useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
    const [upcomingEvents, setUpcomingEvents] = useState([]);
    const [previousEvents, setPreviousEvents] = useState([]);

    const processEvents = (events) => {
        const currentDate = new Date();
        const upcoming = [];
        const previous = [];

        events.forEach(event => {
            const eventDate = new Date(event.event_date);
            if (eventDate >= currentDate) {
                upcoming.push(event);
            } else {
                previous.push(event);
            }
        });

        const sortedUpcoming = upcoming.sort((a, b) => new Date(b.event_date) - new Date(a.event_date));
        const sortedPrevious = previous.sort((a, b) => new Date(b.event_date) - new Date(a.event_date));

        setUpcomingEvents(sortedUpcoming);
        setPreviousEvents(sortedPrevious);
    };

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const response = await axios.get("http://localhost:5000/api/events");
                const events = response.data.events;
                localStorage.setItem("public_events", JSON.stringify(events));
                processEvents(events);
            } catch (error) {
                console.error("Error fetching events, trying cache:", error);
                const cached = localStorage.getItem("public_events");
                if (cached) {
                    const events = JSON.parse(cached);
                    processEvents(events);
                } else {
                    console.warn("No cached events available.");
                    setUpcomingEvents([]);
                    setPreviousEvents([]);
                }
            }
        };

        fetchEvents();
    }, []);

    return (
        <div className="activities-container">
            <h1 className="activities-heading">Our Activities</h1>

            {/* Upcoming Events */}
            <h2>Upcoming Events</h2>
            <div className="events-grid">
                {upcomingEvents.map((event) => (
                    <div key={event.eventId} className="event-card">
                        <div className="event-image">
                            {event.image_url ? (
                                <img src={event.image_url} alt={event.event_name} />
                            ) : (
                                <div className="no-image">No Image</div>
                            )}
                        </div>
                        <div className="event-details">
                            <h2 className="event-name">{event.event_name}</h2>
                            <p className="event-description">{event.description}</p>
                            <p className="event-date-time">
                                {new Date(event.event_date).toLocaleDateString()} | {event.event_time}
                            </p>
                            <p className="event-venue">{event.venue}</p>
                        </div>
                        <div className="register-btn-container">
                            <a href="https://academics.klef.in/login" target="_blank" rel="noopener noreferrer">
                                <button className="register-btn">Register Now</button>
                            </a>
                        </div>
                    </div>
                ))}
            </div>

            {/* Previous Events */}
            <br /><br />
            <h2>Previous Events</h2>
            <div className="events-grid">
                {previousEvents.map((event) => (
                    <div key={event.eventId} className="event-card">
                        <div className="event-image">
                            {event.image_url ? (
                                <img src={event.image_url} alt={event.event_name} />
                            ) : (
                                <div className="no-image">No Image</div>
                            )}
                        </div>
                        <div className="event-details">
                            <h2 className="event-name">{event.event_name}</h2>
                            <p className="event-description">{event.description}</p>
                            <p className="event-date-time">
                                {new Date(event.event_date).toLocaleDateString()} | {event.event_time}
                            </p>
                            <p className="event-venue">{event.venue}</p>
                        </div>
                        <div className="register-btn-container">
                            <button className="registration-btn">Registration Closed</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Activities;
