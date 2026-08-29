import { useParams } from "react-router";

export default function RecipePage() {
  const { id } = useParams();

  return (
    <section>
      Recipe Page: {id}
    </section>
  )
}