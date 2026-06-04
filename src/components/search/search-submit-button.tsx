import { Button } from "@/components/ui/button";

type SearchSubmitButtonProps = {
  pending?: boolean;
};

export function SearchSubmitButton({ pending = false }: SearchSubmitButtonProps) {
  return (
    <Button
      type="submit"
      disabled={pending}
      size="lg"
      className="h-12 rounded-full px-6 text-base shadow-[0_16px_40px_rgba(10,51,47,0.18)]"
    >
      {pending ? "Ищем компании..." : "Найти компании без сайта"}
    </Button>
  );
}
