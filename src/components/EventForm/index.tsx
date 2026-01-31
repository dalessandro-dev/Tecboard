import { FormTitle } from "../FormTitle";
import { FormField } from "../FormField";
import { FormLabel } from "../FormLabel";
import { FormInput } from "../FormInput";
import { CreateEventButton } from "../CreateEventButton";
import "./event-form.css";
import { FormSelect } from "../FormSelect";

export function EventForm({
  themes,
  submittingForm
}: {
  themes: { id: number; name: string }[];
  submittingForm: (event: any) => void;
}) {
  function handleSubmittedForm(formData: FormData) {
    const event = {
      cover: formData.get("cover"),
      date: new Date(formData.get("date") as string),
      title: formData.get("title"),
      theme: themes.find((theme) => theme.id === Number(formData.get("theme")))?.name,
    };

    submittingForm(event)
  }

  return (
    <form className="event-form" action={handleSubmittedForm}>
      <FormTitle>Preencha para criar um evento</FormTitle>

      <div className="fields">
        <FormField>
          <FormLabel htmlFor="title">Qual o nome do evento?</FormLabel>
          <FormInput type="text" id="title" name="title" placeholder="Summer dev hits" />
        </FormField>

        <FormField>
          <FormLabel htmlFor="date">Qual a data do evento?</FormLabel>
          <FormInput type="date" name="date" id="date" placeholder="24/12/2006" />
        </FormField>

        <FormField>
          <FormLabel htmlFor="theme">Qual o tema do evento?</FormLabel>
          <FormSelect options={themes} id="theme" name="theme" />
        </FormField>

        <FormField>
          <FormLabel htmlFor="cover">
            Insira a url da imagem do evento
          </FormLabel>
          <FormInput type="text" name="cover" id="cover" placeholder="https://image.com" />
        </FormField>

        <CreateEventButton>Criar evento</CreateEventButton>
      </div>
    </form>
  );
}
