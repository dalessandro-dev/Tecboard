import "./App.css";
import { Banner } from "./components/Banner";
import { EventForm } from "./components/EventForm";
import { Logo } from "./components/Logo";
import { Theme } from "./components/Theme";
import { Card, type ICard } from "./components/Card";
import { useState } from "react";

function App() {
  const [events, setEvents] = useState<ICard[]>([
    {
      id: 1,
      title: "Mulheres no front",
      cover:
        "https://mazza.tech/wp-content/uploads/2023/03/img-post-mar-01.jpg",
      theme: "back-end",
      date: new Date(),
    },
  ]);

  const themes = [
    {
      id: 1,
      name: "back-end",
    },
    {
      id: 2,
      name: "front-end",
    },
    {
      id: 3,
      name: "devops",
    },
    {
      id: 4,
      name: "inteligência artificial",
    },
    {
      id: 5,
      name: "data science",
    },
    {
      id: 6,
      name: "cloud",
    },
  ];

  const createEvent = (event: any): void => {
    setEvents([...events, { ...event, id: events.length + 1 }]);
  };

  return (
    <main>
      <Logo />

      <Banner />

      <EventForm themes={themes} submittingForm={createEvent} />

      <section className="container">
        {themes.map((theme) => {
          if (!events.some((event) => event.theme === theme.name)) {
            return null;
          }

          return <section className="theme-section" key={theme.id}>
            <Theme theme={theme} />

            <div className="theme-cards">
              {events
                .filter((event) => event.theme == theme.name)
                .map((event) => (
                  <Card key={event.id} event={event} />
                ))}
            </div>
          </section>;
        })}
      </section>
    </main>
  );
}

export default App;
