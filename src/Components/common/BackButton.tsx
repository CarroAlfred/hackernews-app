import Link from "next/link";
import styles from "./BackButton.module.scss";
type Props = {
  url: string;
};

export default function BackButton({ url }: Props) {
  return (
    <Link href={url} className={styles.goBack}>
      {"<"} go back
    </Link>
  );
}
