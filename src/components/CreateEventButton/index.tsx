import './create-event-button.css'

export function CreateEventButton({ children }: Record<string, string>) {
    return (
        <button type="submit" className="create-event-button">{children}</button>
    )
}