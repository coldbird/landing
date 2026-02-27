import { BirdErrorPage } from "@/components/errors";

export default function NotFound(): React.JSX.Element {
  return <BirdErrorPage statusCode={404} />;
}
