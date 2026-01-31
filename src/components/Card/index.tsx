import './card.css'

export interface ICard {
  id: number;
  title: string;
  cover: string;
  date: Date;
  theme: string;
}

export function Card({ event }: { event: ICard }) {
  return (
    <div className="card">
      <img src={event.cover} alt={event.title} />
      <div className="card-body">
        <p className="tag">{event.theme}</p>
        <p className="date">{event.date.toLocaleDateString("pt-BR")}</p>
        <h4 className="card-title">{event.title}</h4>
      </div>
    </div>
  );
}
